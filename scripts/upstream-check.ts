#!/usr/bin/env node
/**
 * Report how far the inspiration repos have moved since AGENTS.md was last
 * reviewed against them. Read-only; updating UPSTREAMS.json after a review
 * is a deliberate, human step. Exits 2 when any upstream moved, 1 when a
 * check itself failed.
 *
 *   node scripts/upstream-check.ts      (uses GITHUB_TOKEN when set)
 */
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { upstreams } = JSON.parse(readFileSync(join(ROOT, "UPSTREAMS.json"), "utf8"));

const headers: Record<string, string> = { "User-Agent": "hstack-core-upstream-check", Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function gh(path: string) {
  const res = await fetch(`https://api.github.com/${path}`, { headers });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

let stale = 0;
let errors = 0;
for (const u of upstreams) {
  try {
    const cmp = await gh(`repos/${u.repo}/compare/${u.last_reviewed}...HEAD`);
    const ahead = cmp.ahead_by as number;
    const mark = ahead === 0 ? "current" : `${ahead} new commit${ahead === 1 ? "" : "s"}`;
    if (ahead > 0) stale++;
    console.log(`${u.repo.padEnd(38)} ${mark.padEnd(16)} last reviewed ${u.reviewed_on}`);
    if (ahead > 0) console.log(`${"".padEnd(38)} review: https://github.com/${u.repo}/compare/${u.last_reviewed}...HEAD`);
  } catch (e) {
    console.log(`${u.repo.padEnd(38)} CHECK FAILED: ${(e as Error).message}`);
    errors++;
  }
}
if (errors) console.log(`\n${errors} check(s) failed; this run proves nothing about those upstreams.`);
console.log(stale === 0
  ? errors ? "" : "\ncore is reviewed against all upstreams."
  : `\n${stale} upstream(s) moved. Read the compare link(s); if an idea earns a place, re-distill it into AGENTS.md and update UPSTREAMS.json.`);
// 1 = a check failed (don't open a review issue on an outage), 2 = drift found.
process.exitCode = errors ? 1 : stale ? 2 : 0;

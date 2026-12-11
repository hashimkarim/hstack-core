# hstack-core

The always-on core of [hashstack](https://github.com/hashimkarim/hashstack):
one ~80-line [AGENTS.md](AGENTS.md) of session rules for AI coding agents —
proof-of-done discipline, surgical changes, when to ask vs proceed,
goal-driven execution. Small on purpose: this is the only thing a stack
should make every session pay for.

Use it standalone (point your agent's rule file at it, or paste it in), or
let hashstack wire and refresh it for you.

## Credits

None of these principles are original to this repo; the selection and
wording are. The core distills:

| Source | What it lends |
|---|---|
| [backnotprop/pstack](https://github.com/backnotprop/pstack) (Poteto) | lazy loading, principle vocabulary, verification discipline |
| [garrytan/gstack](https://github.com/garrytan/gstack) | context bill, cut-list discipline, evidence-carrying "done" |
| [mattpocock/skills](https://github.com/mattpocock/skills) | writing-for-agents doctrine, invocation taxonomy |
| [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | think before coding, simplicity first, surgical changes, goal-driven execution |

…plus conventions from the author's own projects. The same credits are
embedded in [AGENTS.md](AGENTS.md) itself, so they travel with every copy.

## Staying current

Ideas can't be `git pull`ed — they're re-distilled, never pasted.
[UPSTREAMS.json](UPSTREAMS.json) records the upstream commit each source was
last reviewed at; `node scripts/upstream-check.ts` reports what has moved
since, with compare links. When an upstream idea earns a place, it's
reworded into AGENTS.md and the review SHA is bumped. A weekly workflow
runs the same check and keeps a single "Upstreams moved" issue open while
anything is unreviewed.

Consumers pin rather than track: hashstack ships a snapshot of AGENTS.md
and records the exact commit it came from in its `core/CORE_LOCK.json`.

## License

MIT.

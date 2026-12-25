# Faycal Rafa portfolio

The personal site of Faycal Rafa: an Astro static site with React and TypeScript, in English, French and Arabic, published to GitHub Pages.

## Start here

- **New request:** route by task below; a stage reads only its own `CONTEXT.md` and declared inputs.
- **`continue`:** find the active run in `icm/specs/` — the first stage whose output is missing, unapproved, or not `pass`, or the first `- [ ]` slice in `icm/specs/02-plan/output/master-plan.md` — then load ONLY that stage's `CONTEXT.md` and declared inputs, and execute it. No active run → say so and stop.
- **`auto-proceed`** (or *"proceed without my approval"*): run full `01-spec → 02-plan → 03-implement (fresh subagent/slice) → 04-verify → commit/push` without approval pauses; stop only for meaningful ambiguities, rule conflicts, or failures (`icm/_rules/01` §6).

## Where things live

| Folder | Holds |
|---|---|
| `icm/` | Central ICM context layer (`icm/CONTEXT.md`) |
| `icm/specs/` | The single active run: 01-spec → 02-plan → 03-implement → 04-verify |
| `icm/_rules/` | Canonical invariants, one concern per file; stack facts only in `icm/_rules/11` |
| `icm/_templates/` | Per-artifact starters: spec, plan, verify, check, rule, module/stage context |
| `icm/_tools/` | `links.py`, `check_caps.py`, and `check_icm.py` |
| `.blocks/` | Reusable agent scripts (`caveman-blocks`); deliberate exception to `icm/_tools/` |
| `icm/docs/` | Detailed documentation shelf; start at `icm/docs/CONTEXT.md` |
| `icm/_archive/` | Finished runs (tracked and committed) and superseded material; never loaded by default |
| `src/` | Application source (`src/CONTEXT.md`) |
| `scripts/` | CV PDF and image build helpers |
| `tests/` | `node --test` suite that reads the built site |

## Non-negotiables

- No source edit before an approved spec and master plan for multi-file, 3+ task, schema/API/auth/route, or release work. Small fixes are exempt (`icm/_rules/02` §5).
- Execute a master plan one slice per fresh subagent or session, never all in one context (`icm/_rules/01` §4).
- Every change ends at passing checks and Context Sync; planned runs also archive to `icm/_archive/runs/` (`icm/_rules/03`, `icm/_rules/04`).
- Always write automated tests when possible for every feature or option; after a massive run, check repo status and deliver a performance, architecture, and security audit report to the user (`icm/_rules/04` §2, §6).
- No Telegram bot: this is a public static site, and a bot token in browser code would be readable by anyone.
- Every claim on the site is backed by the CV or by a repository. No invented numbers, uptime, latency or user counts.
- Never link a private repository or a dead site.
- Server-side authorization and tenant scoping only; never trust client claims (`icm/_rules/05`).
- No secrets, `.env`, `icm/tools/tg_config.json`, build output, or logs in git.
- Honor size caps, layer boundaries, i18n, and accessibility (`icm/_rules/07`, `icm/_rules/10`).

## Route by task

| If | Read first | Then |
|---|---|---|
| Small fix | `icm/_rules/02-auto-plan.md` §5 | edit directly, run checks |
| New feature or larger bugfix | `icm/specs/01-spec/CONTEXT.md` | follow 01 → 02 → 03 → 04 |
| Bug or regression triage | `icm/_rules/00-invariants.md` (Archive access) | `icm/_archive/runs/INDEX.md` |
| Design a change | `icm/specs/02-plan/CONTEXT.md` | master plan; stop for approval |
| Execute one slice | `icm/specs/03-implement/CONTEXT.md` | that slice's files only |
| Verify or finish | `icm/specs/04-verify/CONTEXT.md` | checks, Context Sync, archive |
| Commands, versions, ports | `icm/_rules/11-stack-adapters.md` | — |
| Add or change docs | `icm/docs/CONTEXT.md` | `icm/_rules/03` |
| Deploy | `icm/_rules/09-deployment.md` | separate approval |
| Any ambiguity | `icm/_rules/00-invariants.md` | then the owning `CONTEXT.md` |

Checks: `python3 -I icm/_tools/links.py`, `python3 -I icm/_tools/check_caps.py`, `python3 -I icm/_tools/check_icm.py --require-clean-specs`.

<!-- caveman-blocks:start -->
Blocks: read .blocks/INDEX.md before writing a script.
<!-- caveman-blocks:end -->

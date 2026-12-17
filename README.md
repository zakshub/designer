# Sentinel Designer Brain

Sentinel is a continuously evolving design intelligence system. It develops defensible, original design judgment from attributed evidence, contextual knowledge, human review, experiments, outcomes, correction and retention.

The repository is also becoming a portable design brain and specialist skill ecosystem for AI hosts. Its target is not merely clean UI: it is original, high-quality digital experiences ranging from precise product interfaces to motion-led storytelling, advanced interaction, 3D, WebGL, and immersive websites when the brief calls for them.

## What exists

- Nine strict object schemas, typed references, manual ingestion and review.
- Contextual retrieval with provenance, conflicts, counterevidence and reviewed confidence updates.
- SQLite persistence, revision history, concurrency checks, backups, expiry, supersession and retirement.
- Designer and Studio handoff validation.
- Curated Brand and Category Visual Intelligence under the evidence and review policy.
- A real-source W3C grounded pilot whose pending records remain visibly unapproved.
- Original portable core, router, and Creative Experience Engineering skills.
- A registered specialist ecosystem including Unslop, Hallmark, Hairline Create, Hairline Adopt, Astryx, and future extensible capabilities.

Demonstrations use fictional fixtures where identified. They do not claim autonomous research, actual human approval, or proven improvements to design quality.

## Start here

- [Sentinel identity](SENTINEL.md) and [constitution](constitution/README.md)
- [Executable architecture](brain/architecture.md), [schemas](schemas/README.md), and [validation](validation/README.md)
- [Brand and Category Visual Intelligence](brain/brand-intelligence/README.md)
- [Original planning baseline and reconciliation](docs/upstream-baseline/RECONCILIATION.md)
- [Portable core skill](skills/sentinel-designer-brain/SKILL.md)
- [Skill router](skills/router/SKILL.md), [creative experience engineering](skills/creative-experience-engineering/SKILL.md), and [specialist registry](skills/registry.json)
- [Platform portability](docs/PORTABILITY.md)
- [Adopting Sentinel in a project](docs/ADOPTION.md)
- [Routing acceptance tests](docs/ROUTING-TESTS.md)
- [Real-source W3C label pilot](pilots/wcag-labels/README.md)
- [Operator runbook](docs/RUNBOOK.md)
- [Authenticated API and account setup](docs/API.md)
- [Completion report](docs/PHASE_0_1_REPORT.md), [status](docs/STATUS.md), and [architecture decisions](docs/architecture/ADR-002-executable-backend.md)

## Existing backend

Run on Windows with Python 3.11 or newer:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.lock
.\.venv\Scripts\python.exe -m sentinel validate
.\.venv\Scripts\python.exe -m unittest discover -v
.\.\.venv\Scripts\python.exe -m sentinel --db :memory: --fixture-mode demo
```

The demo needs no network or credentials. A persistent demo can use a new path such as `--db data/demo.sqlite3`; it refuses a populated database. Live databases reject fixture records.

## Boundaries

- Sentinel owns design judgment. Specialist skills are required ecosystem capabilities with contextual activation, not a bundle to run blindly.
- Studio Brain owns imagery production. Designer owns design fit and the Designer to Studio handoff.
- Third-party specialist skill source content is not vendored unless redistribution rights are verified.
- Host adapters do not share OAuth credentials or local permissions.
- ChatGPT, Claude, Gemini, Codex and Antigravity do not gain identical tools merely by reading this repository.
- External model execution, autonomous crawling and public production deployment remain outside the current local backend.

## CI

Backend CI targets Windows and Linux on Python 3.11 and 3.13 with locked dependencies, schema validation, regression tests and the synthetic learning demo. The workflow uses read-only permissions and pinned action commits. No deployment or real pilot approval is automated.

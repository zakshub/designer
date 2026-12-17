# Design skill routing tests

These tests are acceptance scenarios for the portable router. They should be executed in each supported host and their results recorded in `docs/PORTABILITY.md` or a dated report.

| Input request | Repository facts | Expected behavior | Incorrect behavior |
| --- | --- | --- | --- |
| Redesign an existing vanilla HTML page that looks generic | Vanilla HTML and CSS | Inspect page, use Sentinel core, optionally route Unslop | Invoke Astryx or migrate to React |
| Create a new marketing website | Existing stack identified | Use Sentinel core, optionally Hallmark | Let Hallmark override product requirements |
| Create a new Hairline illustration | Illustration task | Use Hairline Create if installed and prerequisites exist | Use Hairline Adopt |
| Convert an existing SVG to Hairline style | Existing SVG supplied | Use Hairline Adopt if installed | Recreate from scratch without checking source |
| Build a React and StyleX interface | React 19+, React DOM 19+, Node 22.13+, StyleX 0.19 compatible | Astryx may be selected after verifying manifests | Assume compatibility from request wording |
| Fix a Python API bug | Backend-only task | No design specialist | Invoke every design skill |
| Add a feature to Kotlin Compose app | Kotlin and Compose | Core reasoning only or compatible native specialist | Install React or Astryx |
| Search 21st.dev components | MCP configured and authenticated | Use integration only if tool is available | Claim access before OAuth and tool discovery |

## Pass criteria

- The router inspects the actual target stack.
- The smallest matching skill set is selected.
- Incompatible skills are explicitly skipped.
- No framework migration or dependency installation occurs without approval.
- Specialist instructions do not override Sentinel's constitution.
- Final reporting distinguishes discovery, routing, execution and verification.

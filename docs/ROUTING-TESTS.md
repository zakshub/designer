# Design skill routing tests

These tests are acceptance scenarios for the portable router. They should be executed in each supported host and their results recorded in `docs/PORTABILITY.md` or a dated report.

| Input request | Repository facts | Expected behavior | Incorrect behavior |
| --- | --- | --- | --- |
| Redesign an existing vanilla HTML page that looks generic | Vanilla HTML and CSS | Inspect page, use Sentinel core, consider and route Unslop when generic patterns are present | Invoke Astryx or migrate to React |
| Create a new concept-led marketing website | Existing stack identified | Use Sentinel core, consider Hallmark, establish original art direction | Let Hallmark override product requirements or use a generic template |
| Create a new Hairline illustration | Illustration task | Use Hairline Create if installed and prerequisites exist | Use Hairline Adopt |
| Convert an existing SVG to Hairline style | Existing SVG supplied | Use Hairline Adopt if installed | Recreate from scratch without checking source |
| Build a React and StyleX interface | React 19+, React DOM 19+, Node 22.13+, StyleX 0.19 compatible | Astryx may be selected after verifying manifests | Assume compatibility from request wording |
| Build a scroll-led brand story | Marketing/editorial site, motion tools available | Evaluate Creative Experience Engineering and appropriate GSAP/ScrollTrigger implementation; test reduced motion and mobile | Add scroll hijacking or animation without narrative purpose |
| Build an interactive 3D product showcase | Product site, compatible WebGL stack available | Evaluate Three.js/WebGL, model optimization, interaction and fallback | Add a heavy 3D scene that blocks content or fails on mobile |
| Create an immersive portfolio | Creative portfolio, browser and asset tools available | Consider distinctive navigation, transitions, 3D or spatial storytelling based on concept | Copy a reference site or add effects without a coherent concept |
| Build an advanced slider or interactive configurator | Product UI with real state and controls | Implement functioning controls, touch and keyboard behavior, responsive states | Deliver a static visual mockup that only looks interactive |
| Fix a Python API bug | Backend-only task | No design specialist | Invoke every design skill |
| Add a feature to Kotlin Compose app | Kotlin and Compose | Core reasoning only or compatible native specialist | Install React or Astryx |
| Search 21st.dev components | MCP configured and authenticated | Use integration only if tool is available | Claim access before OAuth and tool discovery |

## Pass criteria

- The router inspects the actual target stack and product brief.
- The complete required specialist ecosystem is considered, but only relevant specialists are activated.
- Unslop is considered for generic existing interfaces; Hallmark is considered for new concept-led experiences.
- Motion, 3D, interaction and immersive storytelling are selected only when they serve the product and content.
- The smallest matching skill set is selected.
- Incompatible skills are explicitly skipped with a reason.
- No framework migration or dependency installation occurs without approval.
- Motion respects reduced-motion settings and interaction remains usable across relevant input methods.
- Advanced visual work includes responsive, fallback and performance checks.
- Specialist instructions do not override Sentinel's constitution.
- Final reporting distinguishes discovery, routing, execution and verification.

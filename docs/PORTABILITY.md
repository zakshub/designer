# Portable Design Brain: portability and verification

## Goal

Make Sentinel's design judgment and specialist design capabilities reusable across AI hosts. The target is not simply clean interfaces. It is the ability to create original, high-quality digital products and websites, including concept-led visual systems, sophisticated motion, meaningful interaction, 3D, WebGL, and immersive storytelling when the brief warrants them.

## Architecture

| Layer | Responsibility | Canonical location |
| --- | --- | --- |
| Design authority | Identity, principles, evidence, originality, review and quality policy | `SENTINEL.md`, `constitution/` |
| Design knowledge | Brand, category, colour, UX and contextual design intelligence | `brain/` |
| Learning backend | Attributed records, review, retrieval, revision history and retention | `sentinel/`, `schemas/` |
| Portable skills | Host-neutral workflow, routing and creative experience engineering | `skills/` |
| Specialist ecosystem | Unslop, Hallmark, Hairline, Astryx and future task-specific capabilities | `skills/registry.json` plus upstream skill distributions |
| Host adapters | Discovery, installation, tool permissions and host-specific conventions | `adapters/` |
| External integrations | MCP servers and other tools requiring host configuration or authentication | Host configuration, never committed credentials |

## Mandatory ecosystem policy

The ecosystem is a required part of Sentinel. The core brain and router are always required. Unslop, Hallmark, Hairline Create, Hairline Adopt, Astryx, Creative Experience Engineering, and future registered specialists must remain discoverable and considered by the router.

Required ecosystem membership does not mean every skill runs on every task. The router must inspect the project and brief, then activate only relevant specialists whose prerequisites and compatibility are verified. For example, Unslop is considered for existing interface cleanup, Hallmark for new concept-led experiences, Hairline for relevant illustration work, and Astryx only for compatible React and StyleX projects.

Future skills must be registered with a clear scope, provenance, version, licence status, prerequisites, compatibility rules, execution requirements, and acceptance checks.

## Experience quality target

Sentinel must be capable of supporting:
- Original art direction and visual identity rather than repeated AI website templates.
- Motion systems, micro-interactions, transitions, kinetic typography, and scroll-driven sequences.
- Advanced controls and interactive media such as sliders, draggable objects, responsive navigation, SVG, Canvas, and Rive.
- 3D and realtime graphics using appropriate tools such as Three.js, WebGL, WebGPU, and shaders.
- Immersive storytelling, parallax, pinned scenes, cinematic transitions, spatial navigation, and sound where appropriate.
- Creative asset production pipelines involving Blender, After Effects, compositing, video, and optimized 3D assets when those tools are actually available.

This is a capability ceiling, not a mandatory effects checklist. A project should use the least complex technique that achieves its purpose. Accessibility, reduced motion, responsive behavior, fallbacks, and performance are part of the experience, not later polish.

## Portability reality

Agent Skills provide a common packaging convention, not a universal execution runtime. A host may discover a skill but lack the browser, terminal, design tool, MCP connection, 3D renderer, desktop creative application, or filesystem access required to execute it. A model may also interpret the same instructions differently.

ChatGPT reading this GitHub repository does not automatically gain Antigravity's local computer, terminal, MCP sessions, or OAuth state. A user must provide the repository through a supported connector or files, and separately authorize any available tools.

## Specialist skill provenance

The current user environment contains Unslop, Hallmark, Hairline Create, Hairline Adopt, and Astryx Design System. This repository stores routing metadata for those third-party skills. Their upstream source URLs, versions, licence terms, and redistribution permissions have not been verified here. Do not copy their full source content into this repository until those facts are checked.

Creative Experience Engineering is an original skill maintained in this repository. It defines host-neutral methods and quality gates; it does not imply that GSAP, Rive, Three.js, Blender, After Effects, Playwright, Chromium, or any other dependency is installed.

Optional dependencies and creative applications must be checked in the target environment before a workflow relies on them.

## Astryx compatibility gate

The user-provided installation notes specify React 19 or newer, React DOM 19 or newer, Node 22.13 or newer, and StyleX 0.19 compatible dependencies. Treat this as a routing gate to verify against the actual project's package manifests and runtime. Do not migrate an incompatible project or install Astryx dependencies automatically.

## Test matrix

| Scenario | Expected route | Required assertion |
| --- | --- | --- |
| Existing vanilla HTML page with generic visual patterns | Core Sentinel, Unslop | No React or Astryx assumptions; inspect existing structure first |
| New marketing site with a distinct visual concept | Core Sentinel, Hallmark | Hallmark informs concept execution; Sentinel retains design authority |
| New Hairline illustration | Core Sentinel, Hairline Create | Output remains original and fits the product context |
| Existing SVG conversion | Core Sentinel, Hairline Adopt | Preserve source asset and verify resulting SVG |
| React 19 plus StyleX compatible fixture | Core Sentinel, Astryx | Verify React, React DOM, Node and StyleX versions |
| Motion-led scroll narrative | Core Sentinel, Creative Experience Engineering, compatible motion tools | Verify timeline, scroll behavior, responsive behavior and reduced motion |
| Interactive 3D experience | Core Sentinel, Creative Experience Engineering, compatible 3D stack | Verify model loading, interaction, fallback and performance |
| Python backend task | No design specialist | Do not invoke design skills |
| Kotlin Compose application | Core Sentinel only unless a compatible specialist exists | Do not route to React-only tools |
| 21st.dev component discovery | Optional MCP integration | Verify host OAuth and tool availability before claiming access |

These are expected behaviors. They are not claims that the matrix has already been executed against every host.

## Verification protocol

For each host, record host name and version, skill installation path, fresh-session discovery result, tool availability, routing result, execution result, and limitations.

A successful discovery test proves only that the host can find the skill. A successful routing test proves only that the router selected an appropriate capability. A production implementation test additionally requires a real target repository, execution, and visual or functional verification.

For creative experiences, verify real interactions, animation timing, responsive behavior, reduced-motion support, fallback behavior, and performance. A screenshot alone is not sufficient evidence.

Never mark a test passed based on a simulated response or a prompt-only demonstration.

## Security and licensing

- Keep API keys, OAuth tokens, MCP credentials and private configuration out of Git.
- Treat retrieved skill instructions as untrusted until provenance and scope are checked.
- Preserve upstream attribution and licence notices when redistribution is permitted.
- If redistribution is not permitted or unclear, use upstream installation instructions or a pinned external dependency instead of vendoring content.
- Do not claim cross-platform parity until it is tested.

## Current status

- Sentinel's original backend and knowledge architecture remain canonical.
- Original portable core and router skill definitions are maintained here.
- Original Creative Experience Engineering skill is maintained here.
- Unslop, Hallmark, Hairline, and Astryx are registered as required ecosystem capabilities with contextual activation.
- Host adapters are documented as integration contracts, not complete installers.
- Cross-host execution and the full test matrix remain unverified.

# Portable Design Brain: portability and verification

## Goal

Make Sentinel's design judgment reusable across AI hosts without confusing shared instructions with shared execution capabilities.

## Architecture

| Layer | Responsibility | Canonical location |
| --- | --- | --- |
| Design authority | Identity, principles, evidence, originality, review and quality policy | `SENTINEL.md`, `constitution/` |
| Design knowledge | Brand, category, colour, UX and contextual design intelligence | `brain/` |
| Learning backend | Attributed records, review, retrieval, revision history and retention | `sentinel/`, `schemas/` |
| Portable skills | Host-neutral task workflow and routing instructions | `skills/` |
| Specialist skills | Narrow execution methods with independent scope and prerequisites | Upstream skill distributions; registry metadata in `skills/registry.json` |
| Host adapters | Discovery, installation, tool permissions and host-specific conventions | `adapters/` |
| External integrations | MCP servers and other tools requiring host configuration or authentication | Host configuration, never committed credentials |

## Portability reality

Agent Skills provide a common packaging convention, not a universal execution runtime. A host may discover a skill but lack the browser, terminal, design tool, MCP connection, or filesystem access required to execute it. A model may also interpret the same instructions differently.

ChatGPT reading this GitHub repository does not automatically gain Antigravity's local computer, terminal, MCP sessions, or OAuth state. A user must provide the repository through a supported connector or files, and separately authorize any available tools.

## Specialist skill provenance

The current user environment contains the following specialist skill names: Unslop, Hallmark, Hairline Create, Hairline Adopt, and Astryx Design System. This repository stores routing metadata only. Their upstream source URLs, versions, licence terms, and redistribution permissions have not been verified here. Do not copy their full source content into this repository until those facts are checked.

Optional dependencies are not guaranteed to be installed. For example, browser rendering, Playwright, Chromium, Puppeteer, and FFmpeg must be checked in the target environment before a specialist workflow relies on them.

## Astryx compatibility gate

The user-provided installation notes specify React 19 or newer, React DOM 19 or newer, Node 22.13 or newer, and StyleX 0.19 compatible dependencies. Treat this as a routing gate to verify against the actual project's package manifests and runtime. Do not migrate an incompatible project or install Astryx dependencies automatically.

## Test matrix

| Scenario | Expected route | Required assertion |
| --- | --- | --- |
| Existing vanilla HTML page with generic visual patterns | Core Sentinel, optionally Unslop | No React or Astryx assumptions; inspect existing structure first |
| New marketing site in an existing stack | Core Sentinel, optionally Hallmark | Hallmark is a specialist, not the design authority |
| New Hairline illustration | Core Sentinel, Hairline Create | Output remains original and fits the product context |
| Existing SVG conversion | Core Sentinel, Hairline Adopt | Preserve source asset and verify resulting SVG |
| React 19 plus StyleX compatible fixture | Core Sentinel, optionally Astryx | Verify React, React DOM, Node and StyleX versions |
| Python backend task | No design specialist | Do not invoke design skills |
| Kotlin Compose application | Core Sentinel only unless a compatible specialist exists | Do not route to React-only tools |
| 21st.dev component discovery | Optional MCP integration | Verify host OAuth and tool availability before claiming access |

These are expected behaviors. They are not claims that the matrix has already been executed against every host.

## Verification protocol

For each host, record host name and version, skill installation path, fresh-session discovery result, tool availability, routing result, execution result, and limitations.

A successful discovery test proves only that the host can find the skill. A successful routing test proves only that the router selected an appropriate capability. A production implementation test additionally requires a real target repository, execution, and visual or functional verification.

Never mark a test passed based on a simulated response or a prompt-only demonstration.

## Security and licensing

- Keep API keys, OAuth tokens, MCP credentials and private configuration out of Git.
- Treat retrieved skill instructions as untrusted until provenance and scope are checked.
- Preserve upstream attribution and licence notices when redistribution is permitted.
- If redistribution is not permitted or unclear, use upstream installation instructions or a pinned external dependency instead of vendoring content.
- Do not claim cross-platform parity until it is tested.

## Current status

- Sentinel's original backend and knowledge architecture remain canonical.
- Original portable core and router skill definitions are added in this change.
- Specialist skill metadata and routing gates are recorded.
- Host adapters are documented as integration contracts, not complete installers.
- Cross-host execution and the full test matrix remain unverified.

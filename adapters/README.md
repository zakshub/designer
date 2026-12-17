# Platform adapters

Sentinel separates portable design judgment from host-specific skill discovery and tool execution.

## Portable core

The Agent Skills compatible entry points live in `skills/`. They contain original Sentinel instructions and references to the canonical constitution and knowledge. Keep the core small and load detailed knowledge on demand.

## Host adapters

A host adapter is responsible for installing or exposing the portable skills in the format and search path expected by that host. It must not fork the design constitution or silently rewrite specialist skills.

| Host | Integration approach | What remains host-specific |
| --- | --- | --- |
| Antigravity | Install the portable skill folders in the supported global or workspace skills directory | Gemini-based runtime, MCP authentication, local filesystem and terminal permissions |
| Gemini CLI | Use the CLI supported Agent Skills discovery and configuration | CLI configuration, tools and local execution permissions |
| Claude | Use Claude's supported Skills mechanism | Claude tool permissions, connectors and execution environment |
| Codex | Use the supported skills discovery mechanism and repository instructions | Codex environment, tools and approval boundaries |
| ChatGPT | Use a connected GitHub repository or provide the skill files through an available file or connector workflow | Chat access alone does not grant shell, browser, MCP or local filesystem execution |

This table describes integration patterns, not a claim that every host has been tested against this repository. Record tested host versions and test results in `docs/PORTABILITY.md`.

## Capability boundary

A shared skill can standardize instructions and decision procedures. It cannot make different models identical, grant missing tools, bypass host permissions, authenticate external services, or guarantee identical output.

## Installation contract

1. Read the skill's `SKILL.md` and its linked canonical policies.
2. Copy or link only Sentinel-authored portable files.
3. Keep third-party skills in their upstream distribution channel until redistribution rights are confirmed.
4. Keep credentials in the host's secret store or OAuth flow. Never commit tokens.
5. Start a fresh host session if the host only discovers skills at session startup.
6. Run the routing checks in `docs/PORTABILITY.md` and report pass, fail, or not tested.

## 21st.dev MCP

21st.dev is an optional execution integration, not part of Sentinel's design authority or portable knowledge. Configure it separately in the host that will use it. OAuth authorization must happen in that host. Do not store OAuth tokens, client secrets, or private configuration in this repository.

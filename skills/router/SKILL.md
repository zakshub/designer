---
name: sentinel-design-skill-router
description: Classify a design or implementation task and route it to compatible specialist skills only after inspecting the target repository and checking skill scope, prerequisites, and licensing.
---

# Sentinel Design Skill Router

## Purpose

Route work to the smallest useful set of specialist capabilities. Sentinel remains the authority for design judgment. This router does not replace repository inspection or the core Sentinel workflow.

## Routing procedure

1. Inspect the repository before selecting a skill. Determine framework, framework version, package manager, runtime, styling system, existing component library, test tools, and current conventions.
2. Classify the requested outcome and whether it is design reasoning, implementation, illustration, visual cleanup, adoption of an existing asset, or non-design engineering.
3. Read the matching entry in `../registry.json`. Check scope, prerequisites, exclusions, source location, licence status, and execution dependencies.
4. Route only if the task matches the skill's declared scope and all mandatory prerequisites are satisfied.
5. If compatibility is uncertain, do not route. Ask for the missing fact only when it blocks safe progress; otherwise use the core Sentinel workflow.
6. Keep specialist execution subordinate to product context, originality, accessibility, and quality review.
7. Record the selected skill and reason in the final work report.

## Initial routing map

- Existing interface contains generic or low-quality visual patterns and needs a contextual redesign: consider Unslop.
- New marketing or product experience needs a deliberate visual concept: consider Hallmark.
- Create new Hairline illustrations: consider Hairline Create.
- Convert or adopt existing SVG artwork into Hairline conventions: consider Hairline Adopt.
- A React application explicitly meets the Astryx compatibility requirements: consider Astryx Design System.
- Backend, data, infrastructure, tests, content-only tasks, or unrelated engineering: do not invoke a design specialist unless the requested output genuinely includes design work.

## Astryx compatibility gate

Only route when the target project is verified to use React 19 or newer, React DOM 19 or newer, Node.js 22.13 or newer, and the required StyleX 0.19 compatible setup. Verify actual package files and runtime, not a user interface label or assumption.

Do not install packages, change framework versions, migrate styling, or alter project configuration merely to make Astryx fit. If the stack is incompatible, skip Astryx and continue with the existing stack.

## Non-negotiable rules

- Never invoke all skills as a bundle.
- Never let a specialist skill dictate the product's entire visual identity.
- Never copy third-party skill content into this repository until redistribution rights are verified.
- Never route a task based only on a keyword when repository context contradicts it.
- A routing decision is not proof that the skill executed successfully.

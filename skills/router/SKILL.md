---
name: sentinel-design-skill-router
description: Classify a design or implementation task and route it to compatible specialist skills only after inspecting the target repository and checking skill scope, prerequisites, provenance, and licensing.
---

# Sentinel Design Skill Router

## Purpose

Route work to the smallest useful set of specialist capabilities while maintaining a high creative and engineering ceiling. Sentinel remains the design authority. The specialist ecosystem is a required part of the system, but individual specialists are activated by task fit rather than blindly invoked together.

The goal is not merely clean UI. The system must be capable of producing distinctive, high-quality digital experiences: original art direction, expressive interaction, motion systems, scroll-led storytelling, 3D, WebGL, immersive environments, and technically sound implementation when the brief calls for them.

## Mandatory routing workflow

1. Inspect the target repository before choosing a visual direction or specialist. Determine framework and versions, runtime, package manager, rendering approach, styling system, component library, asset pipeline, browser support, testing tools, performance constraints, and existing conventions.
2. Understand the product, audience, content, business objective, user journey, emotional intent, and practical constraints.
3. Classify the requested experience: product interface, marketing site, editorial story, portfolio, campaign, data experience, illustration, 3D environment, immersive narrative, or another explicit category.
4. Read the matching entries in `../registry.json`. Check scope, prerequisites, provenance, version, licence status, execution dependencies, and host availability.
5. Always apply Sentinel's originality and anti-generic design review. Consider Unslop for generic existing interfaces and Hallmark for new concept-led experiences. These capabilities must be available in the ecosystem even when a particular task does not need their execution.
6. Select only specialists whose scope and prerequisites match the project. Include motion, interaction, 3D, WebGL, immersive storytelling, and creative development capabilities when the brief benefits from them.
7. If a capability is missing, report the gap and identify a compatible alternative. Never pretend a skill, tool, browser, renderer, or asset pipeline is available when it is not.
8. Implement the experience in the target project's existing stack unless a change is necessary and approved.
9. Verify actual behavior at relevant viewport sizes. Test interactions, motion, keyboard behavior, reduced motion, loading, fallbacks, and performance where applicable.
10. Report the selected skills, reason for selection, implementation, tests actually run, visual review method, and known limitations.

## Specialist routing map

- Existing generic or recognizably AI-generated interface: Sentinel plus Unslop.
- New marketing, brand, or product experience needing a strong visual concept: Sentinel plus Hallmark.
- New Hairline illustration: Hairline Create.
- Existing SVG conversion or adoption into Hairline conventions: Hairline Adopt.
- Compatible React and StyleX project: Astryx Design System, only after its complete compatibility gate passes.
- Motion-led experience, scroll narrative, transitions, kinetic typography, or complex interaction: Creative Experience Engineering plus compatible motion tools.
- 3D product, spatial scene, shader, WebGL, or immersive environment: Creative Experience Engineering plus a compatible 3D/rendering stack.
- Content, backend, infrastructure, data, or unrelated engineering without a design outcome: do not invoke design specialists unnecessarily.

## Creative quality requirements

A website must not default to the familiar AI-generated visual recipe: interchangeable hero, gradient background, rounded cards, predictable three-column feature grid, generic icon set, and repeated section patterns.

Before implementation, establish a distinct art direction from the product context. Consider composition, typography, visual rhythm, density, material, image treatment, spatial depth, navigation, transitions, interaction grammar, and narrative structure.

The system must be capable of selecting from, but is not limited to:
- Motion design: CSS animation, GSAP timelines, ScrollTrigger, page transitions, kinetic typography, micro-interactions, and stateful motion.
- Interactive media: Rive, canvas, SVG, pointer-driven effects, draggable interfaces, sliders, and responsive interactive storytelling.
- 3D and realtime graphics: Three.js, WebGL, WebGPU where supported, shaders, model loading, lighting, materials, camera movement, and spatial interaction.
- Immersive storytelling: scroll-led narratives, parallax, pinned sequences, cinematic transitions, sound where appropriate, and non-linear navigation.
- Production pipelines: Blender, After Effects, and other creative tools for source assets, rendered sequences, compositing, and optimization.

These are capabilities to evaluate, not a checklist to force into every project. Use the simplest technique that achieves the intended experience. A restrained editorial site can be more original and effective than an unnecessary 3D scene.

## Astryx compatibility gate

Only route when the target project is verified to use React 19 or newer, React DOM 19 or newer, Node.js 22.13 or newer, and the required StyleX 0.19 compatible setup. Verify actual package files and runtime, not a user interface label or assumption.

Do not install packages, change framework versions, migrate styling, or alter project configuration merely to make Astryx fit. If the stack is incompatible, skip Astryx and continue with the existing stack.

## Non-negotiable rules

- The specialist ecosystem is mandatory; indiscriminate execution of every specialist is prohibited.
- Never let a specialist skill dictate the product's entire visual identity.
- Never copy third-party skill content into this repository until redistribution rights are verified.
- Never route a task based only on a keyword when repository context contradicts it.
- Never use motion, 3D, parallax, or effects as decoration without a user or product purpose.
- Respect accessibility, reduced-motion preferences, responsive behavior, loading states, and performance budgets.
- A routing decision is not proof that a specialist executed successfully.
- A beautiful screenshot is not proof that the experience works.

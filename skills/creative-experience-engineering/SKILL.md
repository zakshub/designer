---
name: creative-experience-engineering
description: Plan, build, and verify distinctive motion-led, interactive, 3D, WebGL, and immersive web experiences when justified by the product brief.
---

# Creative Experience Engineering

## Mission

Turn a strong design concept into a working digital experience. This skill extends Sentinel's design judgment into creative frontend engineering. It exists to move beyond static layouts and familiar AI-generated website patterns without treating effects as a substitute for product thinking.

## Start with the experience, not the effect

Before selecting technology, define:
- The audience and purpose.
- The central message, story, or user task.
- The emotional tone and intended pacing.
- The key interaction and what it helps the user understand or do.
- The content sequence and navigation model.
- Device, browser, accessibility, loading, and performance constraints.

Write a short experience concept and identify the few moments that deserve special treatment. Do not begin by adding a hero animation, 3D scene, or parallax because it is fashionable.

## Capability map

### Motion and time

Evaluate CSS animation, GSAP timelines, ScrollTrigger, page transitions, kinetic typography, staggered reveals, state transitions, and micro-interactions. Motion should communicate hierarchy, causality, feedback, continuity, or narrative.

### Interaction

Evaluate Rive, SVG, Canvas, pointer response, custom cursors, draggable objects, sliders, interactive diagrams, responsive menus, and stateful controls. Every interaction needs a clear affordance, meaningful response, keyboard alternative where applicable, and touch behavior.

### 3D and realtime graphics

Evaluate Three.js, WebGL, WebGPU where supported, GLSL shaders, interactive models, camera movement, lighting, materials, and spatial navigation. Use 3D when it adds comprehension, product inspection, spatial context, or a meaningful narrative dimension.

### Immersive storytelling

Evaluate scroll-driven storytelling, parallax, pinned sequences, cinematic transitions, nonlinear exploration, sound, and full-screen visual sequences. The narrative must remain understandable when motion is reduced or unavailable.

### Creative production

When useful and available, use Blender, After Effects, compositing, rendered sequences, and optimized 3D/video assets. Treat source files, export settings, file size, licensing, and handoff as part of the production plan. Do not claim to have used desktop creative software unless it was actually available and used.

## Implementation procedure

1. Inspect the existing project and preserve its framework, styling conventions, and architecture unless an approved change is necessary.
2. Confirm actual versions and available tools before selecting libraries.
3. Establish a visual and motion direction with references that explain the intended mechanism, not merely a moodboard.
4. Build a small representative proof of concept for the riskiest interaction or rendering technique.
5. Implement semantic structure and responsive behavior before layering advanced effects.
6. Add motion and interactive behavior in deliberate stages.
7. Optimize assets, loading, rendering cost, and fallback behavior.
8. Test with mouse, keyboard, touch, narrow and wide viewports, and reduced-motion preferences as relevant.
9. Check that the page remains usable if WebGL, video, sound, or a third-party dependency fails.
10. Report actual implementation and test evidence. Separate completed work from proposed or unavailable production work.

## Quality gates

### Originality

Reject interchangeable template patterns unless the product context genuinely calls for them. Avoid defaulting to the same gradient hero, rounded card grid, generic iconography, and predictable section sequence. Distinctiveness must come from a coherent concept, not random decoration.

### Interaction integrity

A slider must slide, a menu must navigate, a draggable object must drag, and a control must provide visible feedback. Do not present static mock behavior as working interaction.

### Motion integrity

Motion must have timing, easing, hierarchy, and a reason. Avoid excessive movement, scroll hijacking, disorienting transitions, and animation that blocks access to content.

### Responsive integrity

Do not assume desktop effects translate to mobile. Provide touch alternatives, simplified scenes, static fallbacks, or different compositions where appropriate.

### Accessibility

Respect reduced-motion preferences. Preserve keyboard access, focus visibility, semantic controls, readable contrast, captions or alternatives for meaningful media, and content access without animation.

### Performance

Set an appropriate budget for JavaScript, media, 3D models, textures, video, and rendering. Lazy-load noncritical scenes, compress assets, avoid unnecessary render loops, and measure real behavior rather than guessing.

## Decision rule

Choose the lowest-complexity technique that delivers the intended experience:
- Static editorial design when content and typography are strongest.
- CSS and SVG for lightweight motion and interaction.
- GSAP for orchestrated timelines and scroll-driven sequences.
- Rive for designed stateful vector interactions when its runtime is justified.
- Three.js or WebGL for interactive 3D and realtime scenes.
- Blender or After Effects for bespoke production assets when the available workflow supports them.

Do not force all techniques into one project. A restrained, highly crafted site can be more successful than an overproduced immersive page.

## Completion report

State:
- The experience concept and selected techniques.
- Skills and tools actually used.
- Files and components changed.
- Interactions and motion implemented.
- Viewports and input methods tested.
- Accessibility and reduced-motion behavior.
- Performance observations or measurements.
- Missing tools, unverified behavior, and remaining risks.

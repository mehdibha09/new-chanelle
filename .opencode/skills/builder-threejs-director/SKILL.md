---
name: builder-threejs-director
description: Implement Builder Studio scenes in Three.js with deterministic, reusable, GPU-friendly code.
---

# Builder Three.js Director

Use when writing or reviewing scene, object or animation code.

## Scene contract

```ts
export interface BuilderScene {
  id: string;
  duration: number;
  build(ctx: SceneContext): void;
  update(timeSeconds: number): void;
  dispose(): void;
}
```

`update(t)` must be pure with respect to `t`. Never use `+=` deltas, `Date.now()` or timers.

## Implementation order

1. Materials from `MaterialLibrary`.
2. Geometry factories in `src/objects/`.
3. Animation functions in `src/animations/`.
4. Scene assembly in `src/scenes/`.
5. Preview wiring in `src/main.ts`.

## Rendering

- WebGL2, `antialias` per quality profile, `pixelRatio = 1`.
- ACES tone mapping, sRGB output.
- Shadow map size from the profile; one directional shadow light.
- No post-processing in v0.1.0.

## Performance

- Reuse geometries and materials; clone only transforms.
- Dispose geometries, materials and textures in `dispose()`.
- Avoid per-frame allocations in `update`.
- Keep draw calls modest; merge static geometry when sensible.

## Debug

- Expose `window.__builder` with scene, camera, renderer and `renderFrame`.
- Log missing assets and unknown animation IDs loudly.
- Capture frames with Playwright at exact timestamps.

## Rules

- English identifiers and comments.
- No React, no CDN imports, no paid services.
- Register new components and animations in the catalogs.
- Verify by rendering frames, not by assuming.

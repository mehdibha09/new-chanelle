# Animation Catalog

Reusable animation functions. Signature convention:

```ts
type AnimationFn<P> = (target: THREE.Object3D, timeSeconds: number, params: P) => void;
```

All animations are pure functions of time. No accumulated state.

| ID | Name | Purpose | Status |
|---|---|---|---|
| A001 | `moveObject` | Linear/eased translation between two points | PENDING |
| A002 | `rotateObject` | Rotation about an axis | PENDING |
| A003 | `scaleObject` | Uniform or axis scale | PENDING |
| A004 | `addComponent` | Component slides into place, orange flash | PENDING |
| A005 | `removeComponent` | Component detaches and fades | PENDING |
| A006 | `bendBeam` | Vertex deformation along a curve | PENDING |
| A007 | `restoreShape` | Return deformation to rest | PENDING |
| A008 | `highlightProblem` | Red highlight + optional pulse | PENDING |
| A009 | `highlightSuccess` | Teal confirmation flash | PENDING |
| A010 | `stressMap` | Grey→yellow→red gradient on vertices | PENDING |
| A011 | `forceArrow` | Downward vector appears and grows | PENDING |
| A012 | `weightTest` | Load applied, deformation follows | PENDING |
| A013 | `pressureTest` | Inward compression | PENDING |
| A014 | `heatTest` | Color/temperature shift | PENDING |
| A015 | `crossSection` | Mask reveals interior | PENDING |
| A016 | `explodedView` | Parts separate along axes | PENDING |
| A017 | `assemble` | Parts converge to final assembly | PENDING |
| A018 | `compareObjects` | Side-by-side scale comparison | PENDING |
| A019 | `numberReveal` | Overlay counter/typography | PENDING |
| A020 | `cameraZoom` | Controlled orthographic zoom | PENDING |
| A021 | `cameraOrbit` | Limited orbit for inspection | PENDING |
| A022 | `cameraFocus` | Reframe on a component | PENDING |
| A023 | `finalReveal` | Prototype → real-world form | PENDING |
| A024 | `blueprintToggle` | Drawing ↔ model transition | PENDING |
| A025 | `flowVisualization` | Particles or arrows along a path | PENDING |
| A026 | `warningPulse` | Red attention pulse | PENDING |
| A027 | `measure` | Dimension line appears with value | PENDING |
| A028 | `fadeObject` | Opacity transition | PENDING |
| A029 | `rotateWheel` | Rolling wheel matched to travel | PENDING |
| A030 | `cableTension` | Cable tightens / sags | PENDING |

## Rules

- One dominant action per shot.
- Animations respect easing conventions: `easeOutCubic` for assembly, `easeInOutCubic` for tests.
- Timing is authored in seconds relative to the scene; the timeline converts to absolute time.
- Never animate with `+=` increments.
- Physics-driven motion uses fixed timesteps and cached states.

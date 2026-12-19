# Component Catalog

Reusable object factories. A component is added here only when its factory exists in `src/objects/`
and has been rendered at least once.

| ID | Component | Factory | Status | Notes |
|---|---|---|---|---|
| C001 | Bridge deck | `createBridgeDeck` | PENDING | Deformable along X, vertex colors for stress |
| C002 | Bridge support | `createSupport` | PENDING | Simple box pier |
| C003 | Cargo truck | `createTruck` | PENDING | Body + cabin + glass + chassis |
| C004 | Wheel | `createWheel` | PENDING | Cylinder, 32 segments |
| C005 | Force arrow | `createForceArrow` | PENDING | Red downward vector |
| C006 | Stress highlight | `createStressHighlight` | PENDING | Radial red gradient on a surface |
| C007 | Studio ground | `createGround` | PENDING | Shadow-catcher plane |
| C008 | Engineering grid | `createGrid` | PENDING | Faint `#A5A9B0` grid |
| C009 | Measurement line | `createMeasurement` | PENDING | Dimension line + label |
| C010 | Arabic label | `createArabicLabel` | PENDING | HTML/SVG overlay, RTL |
| C011 | Pillar | `createPillar` | PENDING | Vertical support, orange accent variant |
| C012 | Beam | `createBeam` | PENDING | Generic structural beam |
| C013 | Skyscraper module | `createBuilding` | PENDING | Stackable floors |
| C014 | Elevator car | `createElevatorCar` | PENDING | Cabin + cable attach point |
| C015 | Cable | `createCable` | PENDING | Tube geometry between two points |
| C016 | Gear | `createGear` | PENDING | Extruded involute approximation |
| C017 | Pipe | `createPipe` | PENDING | Tube along a curve |
| C018 | Cross-section clip | `createCrossSection` | PENDING | Mask plane |
| C019 | Number counter | `createNumberCounter` | PENDING | Overlay-based |
| C020 | Warning marker | `createWarningMarker` | PENDING | Red ring + pulse |

## Rules

- Factories return geometry and materials only; no animation logic.
- Every factory accepts a params object with sensible defaults.
- Materials come from `MaterialLibrary`; factories never create ad-hoc materials.
- Registered components are reused across episodes; new episodes request additions explicitly.
- Record the first episode and scene that used each component.

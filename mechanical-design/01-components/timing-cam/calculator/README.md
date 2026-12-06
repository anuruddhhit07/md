# Timing Cam Design Calculator

A dependency-free browser calculator for the independent timing-cam and linear-fork module.

## Run

Open `index.html` in a modern browser. Because the JavaScript uses ES modules, browsers may block local-file module imports. If that happens, serve this directory with any static HTTP server, for example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000` and navigate to the calculator directory.

No package installation or backend is required.

## Controlled baseline

| Parameter | Value | Classification |
|---|---:|---|
| Cam cycle | 360° | Fixed |
| Input-to-cam ratio | 10:1 | Fixed |
| Input rotations per cam cycle | 10 | Fixed/derived consistency |
| Fork Position A | 0 mm | Provisional local datum |
| Fork Position B | +5 mm | Provisional |
| Fork stroke | 5 mm | Provisional prototype baseline |
| Stationary dwell ratio A:B | 70:30 | Approved interpretation |
| Motion law | Quintic 3-4-5 | Working candidate; cycloidal comparison retained |

Transition angles α and β are intentionally blank. The calculator never invents them.

## Outputs

- Total transition and dwell angles, A/B dwell angles and segment boundaries.
- Quintic or cycloidal fork displacement profile.
- Peak angular displacement derivatives for rise and return.
- Optional time-domain speed and acceleration when input RPM is supplied.
- Input-shaft rotation synchronization at segment boundaries.
- SVG displacement, velocity and acceleration plots.
- CSV export of sampled motion and synchronization values.

## Geometry boundary

The geometry input area accepts guide offset, roller radius and running clearance and reports the nominal centreline-to-wall offset `ρ = r_f + c`. The calculator does **not** claim that this validates groove curvature, pressure angle, wall self-intersection, contact stress or manufacturability. It does not generate physical groove walls or a CAD solid.

## Engineering conventions

- User-facing timing angles are degrees.
- Derivatives with respect to cam angle are calculated using radians.
- Input-to-cam synchronization: input rotations = cam angle / 36°.
- The 70:30 ratio applies to the two stationary dwell periods; transitions occupy the remaining cycle.
- Quintic and cycloidal functions connect displacement, velocity and acceleration to dwell under the ideal piecewise schedule. Jerk continuity is not claimed.
- Numerical samples include all segment boundaries.

## Files

- `calculator-core.js`: pure calculation functions, independent of the UI.
- `calculator.js`: browser UI, tables, SVG plots and CSV export.
- `index.html`: page structure.
- `styles.css`: responsive styling.
- `README.md`: this guide.

This is an engineering calculation aid, not a manufacturing release. Validate the design and its physical loads, geometry, tolerances and materials before fabrication.

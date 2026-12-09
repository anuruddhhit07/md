# Prototype 5 — Compact 3-Lobe Gravity-Return Test Camshaft

**Saved file:** `camshaft-3lobe-compact.f3d`  
**Printer target:** Bambu Lab 3D printer  
**Fasteners:** 4 × M3×10 mm (or M3×12 mm) screws

## Compact vs. Standard Comparison
- **Footprint**: `46 × 58 mm` (`64 × 84 mm` on standard)
- **Overall height**: `68 mm` (`92 mm` on standard)
- **Cam lobes**: `R_base = 12.0 mm` (`24 mm` base OD), `S = 5.0 mm` (`34 mm` peak OD), `7.0 mm` thick, `12.0 mm` pitch
- **Shaft & journals**: `8.0 mm` shaft, `10.0 mm` journals in `10.5 mm` split bores (`z = 21.0 mm`)
- **Followers**: `6.0 × 6.0 mm` stems in `6.6 × 6.6 mm` slots (`0.30 mm` clearance per side), `R = 3.0 mm` shoes, `12 × 10 × 10 mm` heads

| Lobe | Y Position | Rise (`α`) | Return (`β`) | Dwell A (`D_A`) | Dwell B (`D_B`) |
|---|---|---:|---:|---:|---:|
| `Lobe1` (`Follower1`) | `-15.5 → -8.5 mm` | `36.0°` | `72.0°` | `176.4°` | `75.6°` |
| `Lobe2` (`Follower2`) | `-3.5 → +3.5 mm` | `54.0°` | `54.0°` | `176.4°` | `75.6°` |
| `Lobe3` (`Follower3`) | `+8.5 → +15.5 mm` | `72.0°` | `72.0°` | `151.2°` | `64.8°` |

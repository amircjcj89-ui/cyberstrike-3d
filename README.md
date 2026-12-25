# CyberStrike: Eternity Road — 3D Enhanced

Upgraded edition with **14 CC0 1.0 PBR 3D GLB models** (with synthesized neon emissive maps), **Three.js r169** HDR `UnrealBloomPass` post-processing, procedural wet-asphalt PBR highway, synthwave GLSL sky dome, striped Outrun sun, overhead gantry arches with flanking portal monoliths, patrol fighter jets, fresnel energy shield shader, and full **Windows keyboard + iPad/mobile multi-touch** support.

## How to Run (Windows / macOS / Linux)
Because modern browsers block `file://` loading of `.glb` 3D files and ES modules, serve the folder with a tiny local HTTP server:

- **Windows (easiest):** Double-click `start-windows.bat` (uses Python if installed) — then open `http://localhost:8000`.
- **Or any OS via Python:**
  ```bash
  python3 -m http.server 8000
  ```
- **Or VS Code:** Install *Live Server*, right-click `index.html`, and click *Open with Live Server*.

## Controls
- **Keyboard:** `A`/`D` or `←`/`→` Steer · `Space`/`W`/`↑` Jump · `Shift` Nitro Boost · `F`/`Enter`/Click Fire · `P`/`Esc` Pause
- **Touch (iPad / Mobile):** Multi-touch buttons or Steering Slider, customizable layout (Drag & Drop), hand swap, size, and opacity in **Settings / تنظیمات**.
- **Graphics Quality:** Switch between `ECO` (best for older phones/tablets), `HIGH` (default Bloom), and `ULTRA` (max sharpness — highest render resolution and bloom resolution, with the same balanced bloom strength as HIGH so bright objects ahead never wash out the view).

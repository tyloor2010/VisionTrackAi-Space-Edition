# VisionTrack: Orbital (SpaceBox-01)

Edge-based computer vision system designed to detect and track Low Earth Orbit (LEO) space debris in real time, estimate collision probability, and reduce downlink bandwidth by transmitting lightweight alert telemetry instead of continuous video.

**Live Demo:** [tyloor2010.github.io/VisionTrackAi-Space-Edition](https://tyloor2010.github.io/VisionTrackAi-Space-Edition/)

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Simulation:** HTML5 Canvas (requestAnimationFrame, bounding-box expansion & TTI calculation)
- **Hardware Prototype (SpaceBox-01):** ESP32-CAM (PSRAM), OV2640 sensor, 3D-printed MLI-wrapped shell, servo motor, status LED
- **Deployment:** Static build on GitHub Pages via GitHub Actions

## System Pipeline
1. **Capture:** OV2640 / contrast boost with dynamic sizing (640px / 320px).
2. **Detection & Tracking:** Bounding-box extraction and persistent Track ID.
3. **Collision Engine:** Monitors box expansion rate and center convergence to compute TTI.
4. **Alert Protocol:** When risk > 75%, triggers local alert and emits compact JSON + compressed JPEG.

## Local Development
```bash
git clone https://github.com/tyloor2010/VisionTrackAi-Space-Edition.git
cd VisionTrackAi-Space-Edition
npm install
npm run dev
npm run build
```

## Author
**Mohamed Nasser** — [moonasser.site](https://moonasser.site) · [GitHub (@tyloor2010)](https://github.com/tyloor2010) · mohamednasser75689@gmail.com
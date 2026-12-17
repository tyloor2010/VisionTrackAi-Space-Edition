# VisionTrack: Orbital (SpaceBox-01)

VisionTrack: Orbital is a client-side simulation and hardware prototype specification for detecting Low Earth Orbit debris, estimating collision risk, and reporting compact alerts. The website is not connected to a camera, flight computer, or satellite guidance system.

**Live Demo:** https://tyloor2010.github.io/VisionTrackAi-Space-Edition/

## Architecture and four-stage pipeline

```text
Camera frames
    |
    v
[1 Capture and contrast pre-processing]
    |
    v
[2 Detection and persistent tracking] -- Track ID
    |
    v
[3 Collision probability and TTI engine] -- ΔArea + center convergence
    |
    v
[4 Alerting and bandwidth reduction] -- risk > 75%: JSON + compressed JPEG
```

1. **Capture and pre-processing:** acquire frames from an OV2640 camera and apply contrast adjustment. The prototype specification uses 640 px and 320 px processing sizes.
2. **Detection and tracking:** locate candidate objects, assign a `Track ID`, and maintain object measurements across frames. The browser demo visualizes simulated tracks; it does not run an image detector.
3. **Collision estimation:** compare object size or area between frames and evaluate center convergence. Estimate time to impact (TTI) from growth over time and combine urgency with center offset to calculate a demo risk percentage. The pure calculations are in `src/lib/collision.ts`.
4. **Alerting:** the hardware concept raises a local alert when risk exceeds 75% and sends a compact JSON record with a compressed JPEG snapshot instead of continuous video. The website simulates risk and status; it does not operate a servo or transmit telemetry.

## Technology

- **Web simulation:** React 18, TypeScript, Vite, Tailwind CSS v4, and HTML `<canvas>` rendered with `requestAnimationFrame`.
- **Ground hardware prototype — SpaceBox-01:** ESP32-CAM with PSRAM, OV2640 sensor, 3D-printed MLI-wrapped enclosure, servo motor, and status LED.
- **Deployment:** GitHub Actions builds the static site and deploys `dist/` to GitHub Pages.

The ground prototype is not a space-qualified system. A space-grade design would require mission-qualified imaging and compute hardware, radiation and thermal qualification, fault-tolerant software, and system-level verification.

The hero JPEG and section videos/posters retain their original public asset URLs on the source project's host. The binary files are not present in the Git history, and could not be downloaded in this environment. A fully self-contained deployment requires exporting those files and placing them under `public/`.

## Hardware comparison

| Area | Space-grade concept | Ground prototype (SpaceBox-01) |
| --- | --- | --- |
| Compute | Radiation-tolerant, fault-tolerant onboard processor | ESP32-CAM with PSRAM |
| Imaging | Mission-qualified optical sensor and lens | OV2640 camera sensor |
| Enclosure | Qualified thermal, vacuum, and radiation protection | 3D-printed enclosure with MLI wrapping |
| Response | Validated command interface to spacecraft guidance | Servo motor and status LED for bench demonstration |
| Verification | Environmental qualification and mission safety review | Ground tests and browser-based simulation |

## Target performance and telemetry budget

These are design targets, not measurements from flight hardware. Actual values depend on sensor mode, processor, model, image quality, and communications link.

| Metric | Target |
| --- | --- |
| Frame-to-alert latency | `~100–200 ms` (target) |
| Bandwidth reduction | `~95%+` versus continuous raw video (target) |
| Alert traffic | `~50–200 KB/min` for JSON and compressed snapshots (target) |
| Raw video reference | `~10–30 MB/min` |
| Critical alert threshold | Risk `>75%` |

## Local development and build

Requires Node.js 20.19 or newer and npm.

```sh
git clone https://github.com/tyloor2010/VisionTrackAi-Space-Edition.git
cd VisionTrackAi-Space-Edition
npm install
npm run dev
npm run build
```

The production build is written to `dist/`. Run `npm run preview` to serve that build locally. Collision calculation tests run with `npm test`.

## Repository structure

```text
.
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── index.html                     # Vite HTML entry
├── public/
│   ├── .nojekyll
│   └── favicon.svg
├── src/
│   ├── components/site/           # Page sections and contact dialog
│   ├── components/ui/             # Shared interface components
│   ├── lib/collision.ts           # Pure TTI, risk, and status calculations
│   ├── main.tsx                   # React entry point
│   ├── routes/index.tsx           # Single-page site
│   ├── styles.css
│   └── test/                      # Unit and component tests
├── package.json
├── package-lock.json
└── vite.config.ts
```

## Author

Mohamed Nasser — [moonasser.site](https://moonasser.site) · [github.com/tyloor2010](https://github.com/tyloor2010) · [mohamednasser75689@gmail.com](mailto:mohamednasser75689@gmail.com)

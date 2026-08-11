# DeepShield AI

**Identity fraud detection that never sees your face.**

Remote identity checks ask you to hand your face to a server. This does the opposite: face
matching against an ID document, forensic analysis for signs of synthetic generation, and camera
liveness — all executed inside the browser tab. No photo, frame or descriptor is transmitted
anywhere, because there is no server to transmit it to.

**▶ [Live demo](https://deepshield-ai-yag5.onrender.com)** — no signup, no upload, nothing installed.

[![Live demo](https://img.shields.io/badge/demo-deepshield--ai.onrender.com-a78bfa)](https://deepshield-ai-yag5.onrender.com)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![MediaPipe](https://img.shields.io/badge/MediaPipe-Tasks%20Vision-0097A7?logo=google&logoColor=white)](https://ai.google.dev/edge/mediapipe)
[![License: MIT](https://img.shields.io/badge/License-MIT-8b5cf6.svg)](LICENSE)

> **Ethical use.** This is a portfolio demonstration, not a fraud-prevention product. Do not use
> it to make decisions about a real person's identity, employment, credit or access. Automated
> identity checks fail unevenly across skin tones, ages and disabilities, and a false rejection is
> somebody locked out of their own account.

<!-- SCREENSHOT: docs/hero.png — result card with fraud score gauge and factor breakdown -->

---

## Status

Active build. Landed so far:

- [x] Application shell, routing, design system, ethical-use framing
- [ ] Model loading + face verification against the ID document
- [ ] Forensic pipeline (ELA, block DCT, noise residual) + anomaly heatmap
- [ ] Liveness capture + unified risk engine
- [ ] Analyst dashboard over local history

## How it works

| Stage | What is actually measured |
| --- | --- |
| **Face verification** | Both faces detected and embedded to 128-dimension descriptors; match score is the euclidean distance between them, against the conventional 0.6 threshold. |
| **Image forensics** | Error level analysis, an 8×8 block DCT frequency profile, noise-residual variance and facial landmark asymmetry — classical signal forensics, fused with published weights. |
| **Anomaly heatmap** | Per-block forensic scores rendered as an overlay. An honest visualisation of the measurements, explicitly *not* Grad-CAM over a learned model. |
| **Liveness** | Eye aspect ratio across frames for blink detection, plus head-pose change from the face-mesh transformation matrix. |
| **Risk engine** | Transparent weighted fusion into a 0–100 fraud score and an approve / review / reject decision. Every factor, weight and measured value is shown. |

Every capture step accepts **either the webcam or an uploaded sample image**, so the full flow is
reviewable without granting camera permission.

## Architecture

```mermaid
flowchart TB
    subgraph browser["Browser — the entire application"]
        direction TB
        doc["ID document<br/><i>file input</i>"] --> canvas
        cam["Live capture<br/><i>webcam or sample</i>"] --> canvas
        canvas["Canvas 2D<br/><i>ImageData</i>"]

        canvas --> match["Face verification<br/><i>128-d descriptors</i>"]
        canvas --> forensics["Forensics<br/><i>ELA · DCT · noise</i>"]
        canvas --> live["Liveness<br/><i>face mesh · EAR · pose</i>"]

        forensics --> heat["Anomaly heatmap"]
        match --> risk
        forensics --> risk
        live --> risk
        risk["Risk engine<br/><i>weighted fusion</i>"] --> verdict["Score · decision ·<br/>factor breakdown"]
        verdict --> store[("IndexedDB<br/>hashes + scores only")]
    end

    cdn["CDN<br/><i>model weights, one way</i>"] -.download.-> browser
```

The only network traffic is the one-way download of model weights. Nothing is uploaded.

## Quickstart

```bash
git clone https://github.com/cyberambi/deepshield-ai.git
cd deepshield-ai
npm install
npm run dev
```

Open the printed URL. No environment variables, no services, no API keys. Model weights download
on first use behind a progress indicator.

```bash
npm run build   # production bundle into dist/
npm run lint    # oxlint
npm run test    # vitest — analysis unit tests
```

## Deployment

Live at **[deepshield-ai-yag5.onrender.com](https://deepshield-ai-yag5.onrender.com)**, deployed
as a **Render static site** — CDN-served, never spun down, HTTPS terminated automatically. That
last part is a requirement, not a bonus: `getUserMedia` only works on a secure origin, so the
camera-based liveness check would not run without it.

[`render.yaml`](render.yaml) is a Render Blueprint: point *New → Blueprint* at this repo and it
configures the build, publish directory, SPA rewrite and asset caching. Note the absence of a
`plan` key — a static site has no instance type, and Render rejects the Blueprint if you give it
one.

## Screenshots

<!-- SCREENSHOT: docs/verify-flow.png — three-step verification wizard -->
<!-- SCREENSHOT: docs/heatmap.png — forensic anomaly overlay on a sample image -->
<!-- SCREENSHOT: docs/result.png — fraud score gauge with expandable factor breakdown -->
<!-- SCREENSHOT: docs/dashboard.png — analyst history view -->
<!-- GIF: docs/demo.gif — 15s: upload ID → capture → decision -->

## Limitations

Stated plainly, and repeated in the app's About page:

- **The deepfake detector is not a neural network.** It is classical forensics, not a CNN trained
  on FaceForensics++. It will flag heavily processed genuine photos, and a high-quality generator
  that models sensor noise correctly can pass it.
- **Liveness here is weak by design.** Blink and head-pose defeat a printed photo. They do not
  defeat a competent replay or injection attack.
- **No accuracy figure is claimed.** Thresholds are calibrated on a handful of samples — enough
  to show the pipeline behaves sensibly, nowhere near enough to quote a false-accept rate.
- **Device and browser signals are heuristics.** Weak evidence, easily spoofed, weighted low.

## Roadmap

Deferred deliberately, not forgotten:

- ONNX Runtime Web + a fine-tuned deepfake classifier, with true Grad-CAM — the forensic module
  sits behind an interface built for this swap
- Passive liveness via remote photoplethysmography (pulse from micro colour shifts)
- Voice deepfake detection
- Behavioural biometrics (keystroke and pointer dynamics)
- Continuous re-authentication during a session
- Document authenticity checks: MRZ parsing, security-feature detection

## License

[MIT](LICENSE)

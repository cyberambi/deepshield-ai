# DeepShield AI — Project Context

## What this is

A client-side identity fraud detection pipeline: face verification against an ID document, image
forensics for synthetic-media artefacts, camera liveness, and a transparent risk engine that
fuses them into a decision.

Portfolio project. Working, honest demos beat feature count.

## Hard constraint: frontend only

There is no backend and there will not be one. Face detection, embedding, forensic maths,
liveness landmarks and scoring all run in the browser. Deployment target is a **Render static
site** on the free plan.

Consequences to respect:

- No secrets in the bundle. A static build is public.
- Anything a Python/dlib/PyTorch service would have done must run in JS/WASM or be dropped and
  listed in the README roadmap. Do not add a server to make something easier.
- The camera needs a secure origin. `localhost` and the Render HTTPS domain both qualify.

## Privacy rules (non-negotiable)

The entire pitch is that face images never move. Do not weaken this:

- **Never transmit an image, video frame, or face descriptor off-device.** No analytics, no error
  reporting that could carry pixel data, no third-party embeds on the verify flow.
- **Never persist raw images.** History records a SHA-256 digest of the input plus scores,
  timestamps and the decision — nothing reconstructible.
- Model weights are fetched over the network; user data is not sent back. Keep that asymmetry.

## Non-negotiable: nothing is mocked

Every score must come from real analysis of the pixels the user supplied. No random numbers, no
hardcoded probabilities, no placeholder confidence values.

`src/pages/AboutPage.jsx` is the canonical statement of what the system does and does not do, and
must stay truthful when behaviour changes. In this domain, overstating capability is not just
embarrassing — it is the failure mode that gets real people wrongly rejected.

Specifically:

- The deepfake stage is **classical forensics** (ELA, block DCT, noise residual, landmark
  asymmetry), not a trained CNN. Never label it as a neural network or its heatmap as Grad-CAM.
- **Never quote an accuracy, false-accept or false-reject rate.** None has been measured on a
  dataset large enough to support one.
- Liveness defeats a printed photo, not a replay attack. Say so wherever it is described.

## Sample data

- `samples/` holds CC-licensed real photographs plus procedurally generated synthetic test
  images (resampled, over-smoothed, frequency-manipulated).
- **Never commit real deepfakes or any copyrighted media**, and never commit an identifiable
  person's photo without a licence that clearly permits it.

## Model weights

~25 MB of MediaPipe and face descriptor weights. **Not committed.** Fetched at runtime from a CDN
behind a progress UI; `VITE_MODEL_BASE` repoints at a local copy and `scripts/fetch-models.mjs`
vendors them into `public/models/` (gitignored) for offline work.

## Stack (locked)

- React 19 + Vite 8, plain `.jsx` (no TypeScript)
- Tailwind CSS v4 via `@tailwindcss/vite` — no `tailwind.config.js`, no PostCSS. Design tokens
  live in the `@theme` block in `src/index.css`.
- `react-router-dom` 7
- `@mediapipe/tasks-vision` for face mesh and landmarks; `@vladmandic/face-api` for descriptors
- Canvas 2D for all forensic analysis — no image-processing dependency
- Hand-rolled components — no component library

## Layout

```
src/analysis/   faceMatch, forensics/ (ela, dct, noise, blockiness), liveness, riskEngine
src/components/ presentational + capture widgets
src/pages/      VerifyPage "/verify", DashboardPage "/dashboard", AboutPage "/about"
src/store/      verification history (IndexedDB)
scripts/        fetch-models.mjs
samples/
```

Keep `src/analysis/` free of React imports. Pure functions over `ImageData` and landmark arrays
are what make it unit-testable in the `node` vitest environment.

## Demo affordance (do not remove)

Every capture step must accept **either the webcam or an uploaded sample image**. A reviewer who
declines camera permission still needs to see the whole flow — and the upload path is what makes
the pipeline testable without a browser.

## Commands

- Dev server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Tests: `npm run test` (vitest, `src/**/*.test.js`)

## Definition of done for any change

`npm run build`, `npm run lint` and `npm run test` all clean before it counts as finished.

## Testing rules

- Forensic metrics land on the correct side of their thresholds for known-real vs known-synthetic
  samples.
- Risk engine decision boundaries hold at the edges.
- Every error path returns a human-readable reason: no face, multiple faces, too small, too
  blurry.

## Style

- Functional components and hooks only.
- Colours come from the `@theme` tokens, never hardcoded hex in components.
- Every detection function returns a `reasoning` string in plain English alongside its numbers.
- No TODO comments in committed code. Implement it or leave it out and note it in the roadmap.

## Git

- Sole author: `cyberambi <arjunkrishnasatish2005@gmail.com>`.
- **Never add a `Co-Authored-By` trailer or any generated-by attribution to a commit.**
- Commit at each working milestone. Explain *why* in the body, not just what.

import Panel from '../components/Panel.jsx'
import Stepper from '../components/Stepper.jsx'

const VERIFY_STEPS = [
  { id: 'document', label: 'Identity document', hint: 'Upload the reference photo' },
  { id: 'capture', label: 'Live capture', hint: 'Camera or sample image' },
  { id: 'result', label: 'Decision', hint: 'Fraud score and reasoning' },
]

export default function VerifyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-3 p-3 pb-16">
      <Panel bodyClassName="px-4 py-4">
        <Stepper steps={VERIFY_STEPS} current={0} />
      </Panel>

      <Panel
        title="Step 1 — Identity document"
        subtitle="The reference face this session is checked against"
        bodyClassName="px-5 py-8"
      >
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-line-bright px-6 py-10 text-center">
          <DocumentIcon />
          <p className="text-sm font-medium">Document upload is not wired up yet</p>
          <p className="max-w-sm text-xs leading-relaxed text-muted">
            Once connected, the uploaded photo is decoded to a canvas, checked for a single
            usable face, and embedded to a descriptor — locally. The file is never uploaded
            anywhere, because there is nowhere to upload it to.
          </p>
        </div>
      </Panel>

      <Panel title="Pipeline" subtitle="What each stage will compute" bodyClassName="divide-y divide-line">
        <Stage
          name="Face verification"
          detail="Detect and embed both faces to 128-dimension descriptors, then compare by euclidean distance."
        />
        <Stage
          name="Image forensics"
          detail="Error level analysis, block DCT frequency profile, noise residual variance and landmark asymmetry, fused into a synthetic-media score with a block-level anomaly heatmap."
        />
        <Stage
          name="Liveness"
          detail="Face-mesh landmarks across a short capture: eye-aspect-ratio blink detection, head-pose change, and a moiré check for screen replay."
        />
        <Stage
          name="Risk engine"
          detail="Weighted fusion of every signal into a 0-100 fraud score, an approve / review / reject decision, and a written rationale."
        />
      </Panel>
    </div>
  )
}

function Stage({ name, detail }) {
  return (
    <div className="flex gap-3 px-5 py-3.5">
      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/70" />
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs leading-relaxed text-muted">{detail}</p>
      </div>
    </div>
  )
}

function DocumentIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-11 text-muted/60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="8" y="10" width="32" height="28" rx="3" />
      <circle cx="19" cy="21" r="4" />
      <path d="M13 32c1.4-3.2 3.4-4.8 6-4.8s4.6 1.6 6 4.8M29 19h7M29 25h7" strokeLinecap="round" />
    </svg>
  )
}

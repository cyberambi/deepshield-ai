import Panel from '../components/Panel.jsx'

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-3 p-3 pb-16">
      <Panel
        className="border-review/30 bg-review/5"
        bodyClassName="px-5 py-4 text-sm leading-relaxed"
      >
        <p className="mb-1 font-mono text-[11px] tracking-widest text-review uppercase">
          Read this first
        </p>
        <p className="text-ink/90">
          This is a portfolio demonstration, not a fraud-prevention product. Do not use it to make
          decisions about a real person&apos;s identity, employment, credit or access. Automated
          identity checks fail unevenly across skin tones, ages and disabilities, and a false
          rejection here is somebody being locked out of their own account.
        </p>
      </Panel>

      <Panel title="What this is" bodyClassName="space-y-4 px-5 py-5 text-sm leading-relaxed">
        <p>
          <strong>DeepShield AI</strong> checks whether the person presenting an identity document
          is the person in it, whether the image they submitted shows signs of synthetic
          generation, and whether there is a live human in front of the camera at all.
        </p>
        <p className="text-muted">
          Every stage runs client-side — face detection and embedding, the forensic maths, the
          liveness landmarks, the scoring. No photo, frame or descriptor is transmitted anywhere.
          There is no server to transmit it to.
        </p>
        <p className="text-muted">
          That is not just a privacy nicety. Face images are among the most sensitive data a
          system can handle, and the safest architecture for them is one where the data never
          moves.
        </p>
      </Panel>

      <Panel title="What is genuinely computed" bodyClassName="px-5 py-5 text-sm">
        <p className="mb-4 text-muted">
          No stage returns a canned or randomised result. Each score comes from real analysis of
          the pixels you supply:
        </p>
        <ul className="space-y-3">
          <Item label="Face verification">
            Both faces are detected and embedded to 128-dimension descriptors; the match score is
            the euclidean distance between them, against the conventional 0.6 threshold.
          </Item>
          <Item label="Image forensics">
            Error level analysis, an 8x8 block DCT frequency profile, noise-residual variance and
            facial landmark asymmetry — classical signal forensics, each measured on your image
            and combined with published weights.
          </Item>
          <Item label="Liveness">
            Eye aspect ratio across frames for blink detection, plus head-pose change derived from
            the face-mesh transformation matrix.
          </Item>
          <Item label="Risk engine">
            A transparent weighted fusion. Every contributing factor, its weight and its measured
            value are shown, so the decision can be audited rather than trusted.
          </Item>
        </ul>
      </Panel>

      <Panel title="Honest limitations" bodyClassName="px-5 py-5 text-sm">
        <ul className="space-y-3 text-muted">
          <Limit label="The deepfake detector is not a neural network.">
            It is classical forensics — compression, frequency and noise artefacts — not a CNN
            trained on FaceForensics++. It will flag heavily processed genuine photos, and a
            high-quality generator that models sensor noise correctly can pass it. The heatmap
            shows block-level anomaly scores; it is an honest visualisation of those measurements,
            not Grad-CAM over a learned model.
          </Limit>
          <Limit label="Liveness here is weak by design.">
            Blink and head-pose checks defeat a printed photo. They do not defeat a competent
            replay or injection attack. Production systems use active challenges, depth sensing
            and secure capture attestation.
          </Limit>
          <Limit label="Thresholds are calibrated on a handful of samples.">
            Enough to show the pipeline behaves sensibly, nowhere near enough to quote an accuracy
            figure. No false-accept or false-reject rate is claimed, because none has been
            measured on a dataset large enough to mean anything.
          </Limit>
          <Limit label="Browser and device signals are heuristics.">
            They are weak evidence about a session, easily spoofed, and weighted accordingly.
          </Limit>
        </ul>
      </Panel>
    </div>
  )
}

function Item({ label, children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-approve" />
      <span>
        <span className="font-medium">{label}</span> <span className="text-muted">{children}</span>
      </span>
    </li>
  )
}

function Limit({ label, children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-review" />
      <span>
        <span className="font-medium text-ink">{label}</span> {children}
      </span>
    </li>
  )
}

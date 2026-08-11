import Panel from '../components/Panel.jsx'

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3 p-3 pb-16">
      <Panel title="Analyst overview" subtitle="Verification attempts on this device">
        <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
          <ChartIcon />
          <p className="text-sm font-medium">No verification history</p>
          <p className="max-w-sm text-xs leading-relaxed text-muted">
            Completed checks are recorded in this browser&apos;s local database — timestamps,
            scores and decisions only. Images are reduced to a SHA-256 digest and discarded, so
            there is nothing here to leak.
          </p>
        </div>
      </Panel>
    </div>
  )
}

function ChartIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-11 text-muted/60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M8 40h32" strokeLinecap="round" />
      <path d="M11 33l8-9 7 5 11-14" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="24" r="2" />
      <circle cx="26" cy="29" r="2" />
    </svg>
  )
}

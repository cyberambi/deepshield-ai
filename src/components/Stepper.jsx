/**
 * Horizontal progress indicator for the verification flow.
 *
 * `current` is the zero-based index of the active step; everything before it is
 * rendered as complete.
 */
export default function Stepper({ steps, current }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Verification progress">
      {steps.map((step, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : 'todo'
        return (
          <li key={step.id} className="flex min-w-0 flex-1 items-center gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                aria-hidden="true"
                className={[
                  'grid size-7 shrink-0 place-items-center rounded-full border text-xs font-medium transition-colors',
                  state === 'done'
                    ? 'border-approve/40 bg-approve/15 text-approve'
                    : state === 'active'
                      ? 'border-accent/50 bg-accent/15 text-accent'
                      : 'border-line bg-surface-2 text-muted',
                ].join(' ')}
              >
                {state === 'done' ? <CheckIcon /> : i + 1}
              </span>
              <span className="min-w-0">
                <span
                  className={[
                    'block truncate text-sm',
                    state === 'todo' ? 'text-muted' : 'text-ink',
                  ].join(' ')}
                >
                  {step.label}
                </span>
                <span className="block truncate text-[11px] text-muted/70">{step.hint}</span>
              </span>
            </div>
            {i < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={[
                  'hidden h-px flex-1 sm:block',
                  i < current ? 'bg-approve/40' : 'bg-line',
                ].join(' ')}
              />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

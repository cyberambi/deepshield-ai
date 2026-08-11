/** Titled surface used for every step card, result card and dashboard block. */
export default function Panel({ title, subtitle, actions, className = '', bodyClassName = '', children }) {
  return (
    <section className={`overflow-hidden rounded-xl border border-line bg-surface ${className}`}>
      {title ? (
        <header className="flex items-center gap-3 border-b border-line px-4 py-2.5">
          <div className="min-w-0">
            <h2 className="truncate font-mono text-[11px] tracking-widest text-muted uppercase">
              {title}
            </h2>
            {subtitle ? <p className="truncate text-xs text-muted/80">{subtitle}</p> : null}
          </div>
          {actions ? <div className="ml-auto shrink-0">{actions}</div> : null}
        </header>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  )
}

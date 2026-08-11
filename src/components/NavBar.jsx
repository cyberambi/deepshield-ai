import { NavLink } from 'react-router-dom'

const links = [
  { to: '/verify', label: 'Verify' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about', label: 'About' },
]

export default function NavBar() {
  return (
    <header className="flex shrink-0 items-center gap-6 border-b border-line bg-surface/80 px-5 py-3 backdrop-blur">
      <div className="flex items-center gap-2.5">
        <Logo />
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight">DeepShield AI</div>
          <div className="font-mono text-[10px] tracking-widest text-muted uppercase">
            Identity fraud console
          </div>
        </div>
      </div>

      <nav className="flex items-center gap-1">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                'rounded-md px-3 py-1.5 text-sm transition-colors',
                isActive
                  ? 'bg-surface-2 text-ink'
                  : 'text-muted hover:bg-surface-2/60 hover:text-ink',
              ].join(' ')
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto hidden items-center gap-2 sm:flex">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted uppercase">
          <span className="size-1.5 rounded-full bg-approve" />
          No image leaves this device
        </span>
      </div>
    </header>
  )
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
      <path
        d="M16 3l10 3.6v8.2c0 6.4-4.2 11.7-10 13.4-5.8-1.7-10-7-10-13.4V6.6z"
        fill="none"
        stroke="var(--color-accent-dim)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13.5" r="3.2" fill="var(--color-accent)" />
      <path
        d="M10.5 22.5c1.1-2.9 3.1-4.4 5.5-4.4s4.4 1.5 5.5 4.4"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

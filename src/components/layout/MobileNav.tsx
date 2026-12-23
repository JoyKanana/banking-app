import { NavLink } from 'react-router-dom'
import { visibleNavigation } from '@/config/navigation'
import { useAccount } from '@/domain/account/store'
import { cn } from '@/lib/utils'
import { CloseIcon } from './icons'

type MobileNavProps = {
  onClose: () => void
}

export function MobileNav({ onClose }: MobileNavProps) {
  const account = useAccount()
  const items = visibleNavigation(account.enabledServiceIds)

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d3e40]/70 backdrop-blur-sm md:hidden"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <aside className="flex h-full w-[86%] max-w-sm flex-col border-r border-[#2d7775]/40 bg-[#175a5b] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-wide text-[#fffaf3]">
              RELAY<span className="text-[#f3a1ac]">.</span>
            </h1>
            <p className="mt-1 text-xs text-[#bfe9dd]">
              {account.profile.displayName} · {account.profile.country}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-[#d7f2ef] transition hover:bg-[#236c6d] hover:text-[#fffaf3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8 flex-1 space-y-1.5 overflow-y-auto">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'block rounded-xl px-4 py-3 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]',
                  isActive
                    ? 'bg-[#f3a1ac] text-[#2d3336] shadow-[0_10px_24px_rgba(243,161,172,0.18)]'
                    : 'text-[#cce8e4] hover:bg-[#236c6d] hover:text-[#fffaf3]',
                )
              }
            >
              <span className="block text-sm font-semibold">{item.label}</span>
              <span className="mt-0.5 block text-[11px] leading-snug text-[#9dc9c5]">
                {item.description}
              </span>
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/account?tab=services"
          onClick={onClose}
          className="mt-4 rounded-xl border border-[#bfe9dd]/25 bg-[#104d4f] px-4 py-3 text-sm text-[#d7f2ef] transition hover:border-[#f3a1ac]/60 hover:text-[#fffaf3]"
        >
          Manage services
        </NavLink>
      </aside>
    </div>
  )
}

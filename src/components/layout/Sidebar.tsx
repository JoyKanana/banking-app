import { NavLink } from 'react-router-dom'
import { visibleNavigation } from '@/config/navigation'
import { useAccount } from '@/domain/account/store'
import { cn } from '@/lib/utils'
import { BellIcon } from './icons'

type SidebarProps = {
  onOpenNotifications: () => void
}

export function Sidebar({ onOpenNotifications }: SidebarProps) {
  const account = useAccount()
  const items = visibleNavigation(account.enabledServiceIds)

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-72 flex-col border-r border-[#2d7775]/40 bg-[#175a5b] p-6 md:flex">
      <div>
        <NavLink
          to="/dashboard"
          className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]"
        >
          <h1 className="text-2xl font-bold tracking-wide text-[#fffaf3]">
            RELAY<span className="text-[#f3a1ac]">.</span>
          </h1>
          <p className="mt-2 text-xs text-[#c7e8e4]">YOUR WORLD, CONNECTED.</p>
        </NavLink>

        <div className="mt-6 rounded-2xl border border-[#bfe9dd]/25 bg-[#104d4f] p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1bb7ae] text-sm font-semibold text-white">
              {account.profile.displayName
                .split(' ')
                .map((part) => part[0])
                .slice(0, 2)
                .join('')}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#fffaf3]">
                {account.profile.displayName}
              </p>
              <p className="truncate text-xs text-[#bfe9dd]">
                {account.profile.operatingCurrency} · {account.profile.country}
              </p>
            </div>
          </div>
        </div>

        <nav className="mt-7 space-y-1.5">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                cn(
                  'group block rounded-xl px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]',
                  isActive
                    ? 'bg-[#f3a1ac] text-[#2d3336] shadow-[0_10px_24px_rgba(243,161,172,0.18)]'
                    : 'text-[#cce8e4] hover:bg-[#236c6d] hover:text-[#fffaf3]',
                )
              }
            >
              <span className="block text-sm font-semibold">{item.label}</span>
              <span className="mt-0.5 block text-[11px] leading-snug text-[#9dc9c5] group-hover:text-[#dff8f4]">
                {item.description}
              </span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto space-y-3 pt-6">
        <button
          type="button"
          onClick={onOpenNotifications}
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#bfe9dd]/25 bg-[#104d4f] px-4 py-3 text-left transition hover:border-[#f3a1ac]/60 hover:bg-[#236c6d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium text-[#d7f2ef]">
            <BellIcon className="h-4 w-4" />
            Activity
          </span>
          {account.unreadCount > 0 && (
            <span className="rounded-full bg-[#f3a1ac] px-2 py-0.5 text-xs font-semibold text-[#3b3135]">
              {account.unreadCount}
            </span>
          )}
        </button>

        <NavLink
          to="/account?tab=services"
          className="block rounded-xl px-4 py-2 text-xs text-[#bfe9dd] transition hover:text-[#fffaf3]"
        >
          {account.enabledServiceIds.length} services active · Manage
        </NavLink>

        <p className="px-4 text-xs text-[#8fb8b5]">
          Project Relay · Early preview
        </p>
      </div>
    </aside>
  )
}

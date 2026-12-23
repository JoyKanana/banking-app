import { useAccount } from '@/domain/account/store'
import { BellIcon, MenuIcon } from './icons'

type MobileHeaderProps = {
  onOpenMenu: () => void
  onOpenNotifications: () => void
}

export function MobileHeader({
  onOpenMenu,
  onOpenNotifications,
}: MobileHeaderProps) {
  const account = useAccount()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#dbe7e2] bg-[#f7f2ea]/95 px-5 py-4 backdrop-blur md:hidden">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open navigation"
        className="rounded-lg p-2 text-[#52666b] transition hover:bg-[#e5f4f0] hover:text-[#175a5b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      <h1 className="text-xl font-bold tracking-wide text-[#26383d]">
        RELAY<span className="text-[#f3a1ac]">.</span>
      </h1>

      <button
        type="button"
        onClick={onOpenNotifications}
        aria-label="Open notifications"
        className="relative rounded-lg p-2 text-[#52666b] transition hover:bg-[#e5f4f0] hover:text-[#175a5b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]"
      >
        <BellIcon className="h-5 w-5" />
        {account.unreadCount > 0 && (
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#f3a1ac]" />
        )}
      </button>
    </header>
  )
}

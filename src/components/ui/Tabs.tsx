import { cn } from '@/lib/utils'

export type TabItem<T extends string = string> = {
  id: T
  label: string
  count?: number
}

type TabsProps<T extends string> = {
  items: TabItem<T>[]
  active: T
  onChange: (id: T) => void
  className?: string
}

export function Tabs<T extends string>({
  items,
  active,
  onChange,
  className,
}: TabsProps<T>) {
  return (
    <div
      className={cn(
        'flex gap-1.5 overflow-x-auto rounded-2xl border border-[#dbe7e2] bg-[#fffdfa] p-1.5 shadow-[0_12px_30px_rgba(35,77,77,0.04)]',
        className,
      )}
      role="tablist"
    >
      {items.map((item) => {
        const isActive = item.id === active

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              'inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a1ac]',
              isActive
                ? 'bg-[#f3a1ac] text-[#3b3135] shadow-[0_8px_18px_rgba(243,161,172,0.18)]'
                : 'text-[#607278] hover:bg-[#e5f4f0] hover:text-[#175a5b]',
            )}
          >
            {item.label}
            {typeof item.count === 'number' && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[10px]',
                  isActive
                    ? 'bg-[#fff1f2]/70 text-[#6c3d47]'
                    : 'bg-[#edf9f5] text-[#718085]',
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

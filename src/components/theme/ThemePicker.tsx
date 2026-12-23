import { Badge, Card } from '@/components/ui'
import { cn } from '@/lib/utils'
import { relayThemes, useRelayTheme } from './ThemeProvider'

export function ThemePicker() {
  const { theme: selectedTheme, setTheme } = useRelayTheme()

  return (
    <Card className="xl:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
            Relay appearance
          </p>
          <h3 className="mt-1 text-lg font-semibold">Choose your atmosphere</h3>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Pick a visual mood for Relay. Your choice is saved on this device and
            applies across the dashboard, wishlist, payments and workspaces.
          </p>
        </div>
        <Badge className="border-teal-400/30 bg-teal-400/10 text-teal-300">
          {relayThemes.find((item) => item.id === selectedTheme)?.label}
        </Badge>
      </div>

      <div
        className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
        role="radiogroup"
        aria-label="Relay themes"
      >
        {relayThemes.map((item) => {
          const isSelected = item.id === selectedTheme

          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setTheme(item.id)}
              className={cn(
                'group rounded-2xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300',
                isSelected
                  ? 'border-teal-400/70 bg-teal-400/10 shadow-[0_0_0_1px_rgba(15,118,110,0.18)]'
                  : 'border-white/10 bg-slate-950/60 hover:border-teal-400/40 hover:bg-white/5',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  {item.swatches.map((swatch) => (
                    <span
                      key={swatch}
                      className="h-6 w-6 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: swatch }}
                    />
                  ))}
                </div>
                {isSelected && (
                  <Badge className="px-2 py-0.5 text-[10px] text-teal-300">
                    Active
                  </Badge>
                )}
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-100">{item.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {item.description}
              </p>
            </button>
          )
        })}
      </div>
    </Card>
  )
}

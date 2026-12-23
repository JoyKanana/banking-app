import { useMemo, useState } from 'react'
import { Badge, Button, Card, PageHeader } from '@/components/ui'
import type { CurrencyCode } from '@/domain/money/types'
import { formatMoney } from '@/lib/format'
import { cn } from '@/lib/utils'

type InternationalRail = 'card' | 'remittance' | 'mpesa'

const currencies: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'KES']
const ratesPerKes: Record<CurrencyCode, number> = {
  KES: 1,
  USD: 129.5,
  EUR: 140.2,
  GBP: 164.8,
  NGN: 0.08,
  ZAR: 7.1,
}

const railDetails: Record<
  InternationalRail,
  {
    label: string
    description: string
    provider: string
    status: 'review_required' | 'sandbox'
    arrival: string
    feeRate: number
    fixedFee: number
  }
> = {
  card: {
    label: 'International card checkout',
    description: 'Visa, Mastercard and supported wallets through an approved checkout provider.',
    provider: 'Flutterwave / Paystack',
    status: 'review_required',
    arrival: 'Usually minutes after provider approval',
    feeRate: 0.029,
    fixedFee: 0.35,
  },
  remittance: {
    label: 'Bank or remittance transfer',
    description: 'Give the sender clear instructions for a regulated transfer to your Kenyan bank or M-Pesa.',
    provider: 'Wise / regulated remittance partner',
    status: 'review_required',
    arrival: 'Minutes to one business day',
    feeRate: 0.02,
    fixedFee: 0.5,
  },
  mpesa: {
    label: 'Local M-Pesa payout',
    description: 'A Kenya-first option for local senders and approved payout flows.',
    provider: 'M-Pesa (Kenya)',
    status: 'sandbox',
    arrival: 'Usually minutes on supported rails',
    feeRate: 0.01,
    fixedFee: 25,
  },
}

function money(value: number): number {
  return Number(value.toFixed(2))
}

export function InternationalPaymentsPage() {
  const [senderCurrency, setSenderCurrency] = useState<CurrencyCode>('USD')
  const [senderAmount, setSenderAmount] = useState('100')
  const [rail, setRail] = useState<InternationalRail>('card')
  const [recipientStageName, setRecipientStageName] = useState('Amina')
  const [feedback, setFeedback] = useState<string | null>(null)

  const selectedRail = railDetails[rail]
  const quote = useMemo(() => {
    const amount = Math.max(Number(senderAmount) || 0, 0)
    const fee = money(amount * selectedRail.feeRate + selectedRail.fixedFee)
    const netSenderAmount = Math.max(amount - fee, 0)
    const recipientAmount = money(netSenderAmount * ratesPerKes[senderCurrency])

    return {
      amount,
      fee,
      total: money(amount + fee),
      recipientAmount,
      rate: ratesPerKes[senderCurrency],
    }
  }, [senderAmount, senderCurrency, selectedRail])

  function createPreview() {
    setFeedback(
      'Sandbox preview created. Connect an approved provider account and webhook before accepting real money.',
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="International payments"
        title="Let people reach you from anywhere."
        description="A transparent first release for international senders: card checkout or regulated remittance instructions, with the recipient amount and every fee shown before they continue."
        actions={
          <Badge className="border-amber-400/25 bg-amber-400/5 text-amber-200">
            Sandbox / review required
          </Badge>
        }
      />

      {feedback && (
        <div className="mt-6 rounded-xl border border-sky-400/25 bg-sky-400/5 px-4 py-3 text-sm text-sky-200">
          {feedback}
        </div>
      )}

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Create a payment link</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                The sender chooses the rail. Relay keeps the quote, recipient name and status together.
              </p>
            </div>
            <span className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold text-teal-300">
              KES payout
            </span>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
                I am sending
              </label>
              <div className="grid gap-3 sm:grid-cols-[1fr_0.75fr]">
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={senderAmount}
                  onChange={(event) => setSenderAmount(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                  aria-label="Sender amount"
                />
                <select
                  value={senderCurrency}
                  onChange={(event) =>
                    setSenderCurrency(event.target.value as CurrencyCode)
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                  aria-label="Sender currency"
                >
                  {currencies.map((currency) => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
                Payment route
              </label>
              <div className="space-y-2">
                {(Object.entries(railDetails) as [
                  InternationalRail,
                  (typeof railDetails)[InternationalRail],
                ][]).map(([key, detail]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRail(key)}
                    className={cn(
                      'w-full rounded-xl border p-3 text-left transition',
                      rail === key
                        ? 'border-teal-400/50 bg-teal-400/10'
                        : 'border-white/10 bg-slate-950/50 hover:border-white/20',
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-slate-100">
                        {detail.label}
                      </span>
                      <span
                        className={cn(
                          'rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wide',
                          detail.status === 'sandbox'
                            ? 'bg-sky-400/10 text-sky-300'
                            : 'bg-amber-400/10 text-amber-300',
                        )}
                      >
                        {detail.status === 'sandbox'
                          ? 'Sandbox'
                          : 'Review required'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {detail.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
                Recipient stage name
              </label>
              <input
                value={recipientStageName}
                onChange={(event) => setRecipientStageName(event.target.value)}
                placeholder="The name the sender should see"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
              />
              <p className="mt-1.5 text-xs text-slate-500">
                Relay can show a verified stage name while keeping legal identity behind the scenes.
              </p>
            </div>

            <Button type="button" className="w-full" onClick={createPreview}>
              Preview secure payment link
            </Button>
          </div>
        </Card>

        <Card className="border-teal-400/20 bg-gradient-to-br from-teal-400/10 via-slate-900 to-slate-900">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">What the sender sees</h3>
            <Badge className="border-white/10 bg-slate-950/40 text-slate-300">
              Quote preview
            </Badge>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Recipient
            </p>
            <p className="mt-2 text-xl font-semibold text-white">
              {recipientStageName || 'Your stage name'}
            </p>
            <p className="mt-1 text-xs text-slate-500">Kenya · KES payout</p>

            <div className="mt-6 space-y-3 text-sm">
              <QuoteRow label="You send" value={formatMoney(quote.amount, senderCurrency)} />
              <QuoteRow label="Processing fee" value={formatMoney(quote.fee, senderCurrency)} />
              <QuoteRow
                label="Total charged"
                value={formatMoney(quote.total, senderCurrency)}
                strong
              />
              <div className="my-4 border-t border-white/10" />
              <QuoteRow
                label="They receive"
                value={formatMoney(quote.recipientAmount, 'KES')}
                strong
                accent
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <InfoTile
              label="Exchange rate"
              value={'1 ' + senderCurrency + ' = ' + quote.rate.toFixed(2) + ' KES'}
            />
            <InfoTile label="Expected arrival" value={selectedRail.arrival} />
            <InfoTile label="Provider" value={selectedRail.provider} />
            <InfoTile label="Status" value={selectedRail.status === 'sandbox' ? 'Sandbox' : 'Review required'} />
          </div>
        </Card>
      </div>

      <Card className="mt-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Provider readiness</h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">
              Rails are deliberately honest about availability. We will only switch a rail to live after provider approval, credentials, webhook verification and compliance review.
            </p>
          </div>
          <span className="text-xs text-slate-500">First release · Kenya payout</span>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <ReadinessCard
            title="Flutterwave / Paystack"
            description="International card checkout for Visa, Mastercard and supported wallets."
            status="Review required"
          />
          <ReadinessCard
            title="Wise / remittance partner"
            description="Bank-account or M-Pesa instructions for senders who prefer a regulated transfer."
            status="Review required"
          />
          <ReadinessCard
            title="M-Pesa"
            description="Local Kenya rail for supported senders and approved payout flows."
            status="Sandbox"
          />
        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-500">
          Relay does not promise every rail to every creator or worker. Country, business category, KYC and provider policy can change eligibility.
        </p>
      </Card>
    </>
  )
}

function QuoteRow({
  label,
  value,
  strong = false,
  accent = false,
}: {
  label: string
  value: string
  strong?: boolean
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className={cn('text-slate-400', strong && 'font-semibold text-slate-200')}>
        {label}
      </span>
      <span
        className={cn(
          'text-right text-slate-200',
          strong && 'font-semibold',
          accent && 'text-xl text-teal-300',
        )}
      >
        {value}
      </span>
    </div>
  )
}

function InfoTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium leading-relaxed text-slate-200">{value}</p>
    </div>
  )
}

function ReadinessCard({
  title,
  description,
  status,
}: {
  title: string
  description: string
  status: string
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
        <span className="shrink-0 rounded-full bg-amber-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
          {status}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">{description}</p>
    </div>
  )
}

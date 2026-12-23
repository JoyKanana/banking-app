import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Badge, Button, Card, PageHeader, Tabs } from '@/components/ui'
import { formatDate, formatMoney } from '@/lib/format'
import { cn } from '@/lib/utils'

type ControlTab = 'shield' | 'identity' | 'rules' | 'provenance' | 'circles'
type ShieldKey =
  | 'hideBalances'
  | 'neutralNotifications'
  | 'maskDescriptions'
  | 'recipientWarnings'
  | 'accessHistory'

type RuleRow = {
  id: string
  label: string
  description: string
  percentage: number
  tone: 'teal' | 'amber' | 'violet' | 'sky' | 'rose'
}

type Circle = {
  id: string
  name: string
  purpose: string
  members: number
  permission: string
  expires: string
}

const tabs: { id: ControlTab; label: string }[] = [
  { id: 'shield', label: 'Relay Shield' },
  { id: 'identity', label: 'Identity Firewall' },
  { id: 'rules', label: 'Relay Rules' },
  { id: 'provenance', label: 'Balance Provenance' },
  { id: 'circles', label: 'Relay Circles' },
]

const initialRules: RuleRow[] = [
  {
    id: 'spend',
    label: 'Everyday spending',
    description: 'Your safe-to-spend amount',
    percentage: 50,
    tone: 'teal',
  },
  {
    id: 'tax',
    label: 'Tax reserve',
    description: 'Held aside for reporting season',
    percentage: 20,
    tone: 'amber',
  },
  {
    id: 'savings',
    label: 'Savings',
    description: 'Longer-term goals and plans',
    percentage: 15,
    tone: 'violet',
  },
  {
    id: 'business',
    label: 'Business expenses',
    description: 'Tools, transport and operating costs',
    percentage: 10,
    tone: 'sky',
  },
  {
    id: 'emergency',
    label: 'Emergency fund',
    description: 'A buffer for slow months',
    percentage: 5,
    tone: 'rose',
  },
]

const initialCircles: Circle[] = [
  {
    id: 'rent',
    name: 'Home bills',
    purpose: 'Rent and utilities only',
    members: 3,
    permission: 'View bills · contribute',
    expires: 'No expiry',
  },
  {
    id: 'studio',
    name: 'Studio team',
    purpose: 'Shared equipment goal',
    members: 4,
    permission: 'View goal · contribute',
    expires: '31 Dec 2026',
  },
]

export function RelayControlsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedTab = searchParams.get('tab') as ControlTab | null
  const activeTab = tabs.some((tab) => tab.id === requestedTab)
    ? requestedTab as ControlTab
    : 'shield'

  function setTab(tab: ControlTab) {
    const next = new URLSearchParams(searchParams)
    next.set('tab', tab)
    setSearchParams(next)
  }

  return (
    <>
      <PageHeader
        eyebrow="Relay controls"
        title="Money with boundaries."
        description="Protect your privacy, separate your roles and understand every balance without giving up control of the people and work connected to your account."
        actions={
          <Badge className="border-teal-400/25 bg-teal-400/5 text-teal-200">
            Personal controls
          </Badge>
        }
      />

      <Tabs
        className="mt-8"
        items={tabs}
        active={activeTab}
        onChange={setTab}
      />

      <div className="mt-6">
        {activeTab === 'shield' && <ShieldTab />}
        {activeTab === 'identity' && <IdentityTab />}
        {activeTab === 'rules' && <RulesTab />}
        {activeTab === 'provenance' && <ProvenanceTab />}
        {activeTab === 'circles' && <CirclesTab />}
      </div>
    </>
  )
}

function ShieldTab() {
  const [shield, setShield] = useState<Record<ShieldKey, boolean>>({
    hideBalances: true,
    neutralNotifications: true,
    maskDescriptions: false,
    recipientWarnings: true,
    accessHistory: true,
  })
  const [preview, setPreview] = useState(false)

  function toggle(key: ShieldKey) {
    setShield((current) => ({ ...current, [key]: !current[key] }))
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Discreet safety mode</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              A fast safety layer for people who need their financial life to stay private in shared or unsafe spaces.
            </p>
          </div>
          <span className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold text-teal-300">
            {Object.values(shield).filter(Boolean).length}/5 on
          </span>
        </div>

        <div className="mt-5 divide-y divide-white/5">
          <ToggleRow
            label="Hide balances"
            description="Replace balances with a neutral placeholder until you unlock them."
            enabled={shield.hideBalances}
            onChange={() => toggle('hideBalances')}
          />
          <ToggleRow
            label="Neutral notifications"
            description="Use Relay language instead of revealing payment or income details."
            enabled={shield.neutralNotifications}
            onChange={() => toggle('neutralNotifications')}
          />
          <ToggleRow
            label="Mask transaction descriptions"
            description="Show less detail in shared-screen views and notification previews."
            enabled={shield.maskDescriptions}
            onChange={() => toggle('maskDescriptions')}
          />
          <ToggleRow
            label="New-recipient warnings"
            description="Pause before money leaves for a recipient you have not used before."
            enabled={shield.recipientWarnings}
            onChange={() => toggle('recipientWarnings')}
          />
          <ToggleRow
            label="Account access history"
            description="Keep a visible record of devices and sessions that opened Relay."
            enabled={shield.accessHistory}
            onChange={() => toggle('accessHistory')}
          />
        </div>

        <Button
          className="mt-5 w-full"
          variant={preview ? 'secondary' : 'primary'}
          onClick={() => setPreview((current) => !current)}
        >
          {preview ? 'Exit screen privacy preview' : 'Show my screen preview'}
        </Button>
      </Card>

      <div className="space-y-5">
        <Card className={cn(preview && 'border-teal-400/40 bg-teal-400/5')}>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Screen preview
          </p>
          <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/70 p-5">
            <p className="text-sm font-semibold text-slate-100">Good morning, Amina</p>
            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-300">
              {shield.hideBalances ? '••••••••' : 'Ksh 1,873,574'}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {shield.maskDescriptions
                ? 'Recent Relay activity'
                : 'Consultation — debt payoff plan'}
            </p>
            <div className="mt-4 h-2 rounded-full bg-white/5">
              <div className="h-2 w-2/3 rounded-full bg-teal-400/60" />
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            This preview does not change your real account. It shows the privacy treatment someone beside you would see.
          </p>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">Recent access</h3>
            <Badge className="px-2.5 py-1 text-[10px]">Read-only log</Badge>
          </div>
          <div className="mt-4 space-y-3">
            <AccessRow device="Chrome on Windows" location="Nairobi, Kenya" when="Just now" />
            <AccessRow device="Relay mobile preview" location="Nairobi, Kenya" when="Yesterday" />
            <AccessRow device="Chrome on Windows" location="Nairobi, Kenya" when="9 Nov 2026" />
          </div>
        </Card>
      </div>
    </div>
  )
}

function IdentityTab() {
  const [profile, setProfile] = useState<'personal' | 'professional'>('professional')
  const [showBadge, setShowBadge] = useState(true)
  const [allowLinks, setAllowLinks] = useState(true)
  const [feedback, setFeedback] = useState<string | null>(null)

  const isProfessional = profile === 'professional'

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
      <Card>
        <h3 className="text-lg font-semibold">Choose what a contact sees</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-400">
          Your legal identity stays private. You choose whether each payment link uses your personal or professional identity.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <ProfileChoice
            title="Personal"
            name="Amina Wanjiru"
            detail="For friends and household payments"
            active={profile === 'personal'}
            onClick={() => setProfile('personal')}
          />
          <ProfileChoice
            title="Professional"
            name="Amina"
            detail="Verified stage name for work"
            active={profile === 'professional'}
            onClick={() => setProfile('professional')}
          />
        </div>

        <div className="mt-5 space-y-3">
          <ToggleRow
            label="Show verification badge"
            description="Show that Relay verified you without exposing identity documents."
            enabled={showBadge}
            onChange={() => setShowBadge((current) => !current)}
          />
          <ToggleRow
            label="Allow professional payment links"
            description="Let approved links use your stage name instead of your legal name."
            enabled={allowLinks}
            onChange={() => setAllowLinks((current) => !current)}
          />
        </div>

        <Button
          className="mt-5 w-full"
          onClick={() =>
            setFeedback(
              'Identity preferences saved for this preview. Production changes will require an authenticated API request and an audit entry.',
            )
          }
        >
          Save identity preferences
        </Button>
        {feedback && (
          <p className="mt-3 text-xs leading-relaxed text-teal-300">{feedback}</p>
        )}
      </Card>

      <Card className="border-violet-400/20 bg-gradient-to-br from-violet-400/10 via-slate-900 to-slate-900">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
          Sender preview
        </p>
        <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-400/15 text-sm font-semibold text-violet-200">
              AW
            </span>
            <div>
              <p className="font-semibold text-white">
                {isProfessional ? 'Amina' : 'Amina Wanjiru'}
              </p>
              <p className="text-xs text-slate-500">
                Kenya · {isProfessional ? 'Professional profile' : 'Personal profile'}
              </p>
            </div>
            {showBadge && (
              <span className="ml-auto rounded-full bg-teal-400/10 px-2 py-1 text-[10px] font-semibold text-teal-300">
                Verified
              </span>
            )}
          </div>
          <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Payment purpose</p>
            <p className="mt-1 text-sm text-slate-200">Studio equipment contribution</p>
            <p className="mt-3 text-2xl font-semibold text-white">Ksh 18,000</p>
            <p className="mt-1 text-xs text-slate-500">
              {allowLinks ? 'Professional payment link' : 'Payment links disabled'}
            </p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Identity Firewall keeps the public view narrow while the private verification record remains protected behind Relay controls.
        </p>
      </Card>
    </div>
  )
}

function RulesTab() {
  const [rules, setRules] = useState<RuleRow[]>(initialRules)
  const [feedback, setFeedback] = useState<string | null>(null)
  const total = useMemo(
    () => rules.reduce((sum, rule) => sum + rule.percentage, 0),
    [rules],
  )
  const valid = total === 100

  function updateRule(id: string, value: string) {
    const percentage = Math.max(0, Math.min(100, Number(value) || 0))
    setRules((current) =>
      current.map((rule) => (rule.id === id ? { ...rule, percentage } : rule)),
    )
    setFeedback(null)
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Route every payment you receive</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Start with a calm default. Change the percentages when your month or income changes.
            </p>
          </div>
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-semibold',
              valid
                ? 'bg-teal-400/10 text-teal-300'
                : 'bg-rose-400/10 text-rose-300',
            )}
          >
            {total}% allocated
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="rounded-xl border border-white/10 bg-slate-950/50 p-4"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'h-3 w-3 rounded-full',
                    rule.tone === 'teal' && 'bg-teal-400',
                    rule.tone === 'amber' && 'bg-amber-400',
                    rule.tone === 'violet' && 'bg-violet-400',
                    rule.tone === 'sky' && 'bg-sky-400',
                    rule.tone === 'rose' && 'bg-rose-400',
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-100">{rule.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{rule.description}</p>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={rule.percentage}
                    onChange={(event) => updateRule(rule.id, event.target.value)}
                    className="w-16 rounded-lg border border-white/10 bg-slate-900 px-2 py-1.5 text-right text-sm text-white focus:border-teal-400/60 focus:outline-none"
                    aria-label={rule.label + ' percentage'}
                  />
                  <span className="text-sm text-slate-500">%</span>
                </div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/5">
                <div
                  className={cn(
                    'h-2 rounded-full',
                    rule.tone === 'teal' && 'bg-teal-400',
                    rule.tone === 'amber' && 'bg-amber-400',
                    rule.tone === 'violet' && 'bg-violet-400',
                    rule.tone === 'sky' && 'bg-sky-400',
                    rule.tone === 'rose' && 'bg-rose-400',
                  )}
                  style={{ width: rule.percentage + '%' }}
                />
              </div>
            </div>
          ))}
        </div>

        <Button
          className="mt-5 w-full"
          disabled={!valid}
          onClick={() =>
            setFeedback('Relay Rule set saved. New incoming payments will follow this allocation in the production API.')
          }
        >
          Save Relay Rules
        </Button>
        {feedback && (
          <p className="mt-3 text-xs leading-relaxed text-teal-300">{feedback}</p>
        )}
      </Card>

      <Card className="border-amber-400/20 bg-amber-400/5">
        <p className="text-xs uppercase tracking-[0.18em] text-amber-300/80">
          Example
        </p>
        <h3 className="mt-3 text-xl font-semibold text-white">
          A Ksh 100,000 creator payment
        </h3>
        <div className="mt-5 space-y-3">
          {rules.map((rule) => (
            <div key={rule.id} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-slate-300">{rule.label}</span>
              <span className="font-semibold text-white">
                {formatMoney(100000 * (rule.percentage / 100), 'KES')}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-5 border-t border-amber-400/20 pt-4">
          <p className="text-xs leading-relaxed text-slate-400">
            Rules are not a tax calculation or financial advice. They are routing preferences that should be reviewed before launch.
          </p>
        </div>
      </Card>
    </div>
  )
}

function ProvenanceTab() {
  const [showAll, setShowAll] = useState(false)
  const entries = [
    {
      label: 'Creator earnings',
      amount: 420590,
      note: 'Verified creator subaccount',
      tone: 'teal',
    },
    {
      label: 'Pending settlement',
      amount: 0,
      note: 'No pending provider settlement',
      tone: 'amber',
    },
    {
      label: 'Reserved for disputes',
      amount: 200000,
      note: 'Held until the review window closes',
      tone: 'violet',
    },
    {
      label: 'This month',
      amount: 18886,
      note: 'Net of recorded fees',
      tone: 'sky',
    },
  ]

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <Card className="border-teal-400/20 bg-gradient-to-br from-teal-400/10 via-slate-900 to-slate-900">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
          Creator subaccount
        </p>
        <p className="mt-3 text-4xl font-bold tracking-tight text-white">
          {formatMoney(420590, 'KES')}
        </p>
        <p className="mt-2 text-sm text-teal-200">Available after current holds</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Metric label="Pending" value={formatMoney(0, 'KES')} />
          <Metric label="Reserved" value={formatMoney(200000, 'KES')} />
        </div>
        <Button
          className="mt-6 w-full"
          variant={showAll ? 'secondary' : 'primary'}
          onClick={() => setShowAll((current) => !current)}
        >
          {showAll ? 'Hide balance reasoning' : 'Explain this balance'}
        </Button>
      </Card>

      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Where this balance came from</h3>
            <p className="mt-1 text-sm text-slate-400">
              A balance should explain itself, not ask you to trust a number.
            </p>
          </div>
          <Badge className="border-amber-400/25 bg-amber-400/5 px-2.5 py-1 text-[10px] text-amber-200">
            3 entries need review
          </Badge>
        </div>

        <div className="mt-5 space-y-3">
          {entries.map((entry) => (
            <div
              key={entry.label}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3"
            >
              <span
                className={cn(
                  'h-2.5 w-2.5 rounded-full',
                  entry.tone === 'teal' && 'bg-teal-400',
                  entry.tone === 'amber' && 'bg-amber-400',
                  entry.tone === 'violet' && 'bg-violet-400',
                  entry.tone === 'sky' && 'bg-sky-400',
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-200">{entry.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{entry.note}</p>
              </div>
              <p className="text-sm font-semibold text-white">
                {formatMoney(entry.amount, 'KES')}
              </p>
            </div>
          ))}
        </div>

        {showAll && (
          <div className="mt-5 rounded-xl border border-teal-400/20 bg-teal-400/5 p-4">
            <p className="text-sm font-semibold text-teal-200">Ledger trail</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Consultation payments, membership income, tips and workshop sales feed the Creator subaccount. Reserved funds are visible separately and do not count as safe-to-spend.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Last reconciled: {formatDate('2026-11-09T00:00:00Z')}
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}

function CirclesTab() {
  const [circles, setCircles] = useState<Circle[]>(initialCircles)
  const [name, setName] = useState('')
  const [purpose, setPurpose] = useState('')
  const [permission, setPermission] = useState('View bills · contribute')
  const [feedback, setFeedback] = useState<string | null>(null)

  function createCircle() {
    if (!name.trim() || !purpose.trim()) {
      setFeedback('Add a circle name and purpose first.')
      return
    }
    setCircles((current) => [
      ...current,
      {
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: name.trim(),
        purpose: purpose.trim(),
        members: 1,
        permission,
        expires: 'No expiry',
      },
    ])
    setName('')
    setPurpose('')
    setFeedback('Circle created for this preview. Invite and permission APIs will control access in production.')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Shared spaces, limited access</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Give people access to one purpose without opening your whole account.
            </p>
          </div>
          <Badge className="border-sky-400/25 bg-sky-400/5 px-2.5 py-1 text-[10px] text-sky-200">
            Permissioned
          </Badge>
        </div>

        <div className="mt-5 space-y-3">
          {circles.map((circle) => (
            <div
              key={circle.id}
              className="rounded-xl border border-white/10 bg-slate-950/50 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-100">{circle.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{circle.purpose}</p>
                </div>
                <span className="text-xs text-slate-500">{circle.members} members</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-400">
                <span className="rounded-full bg-white/5 px-2 py-1">{circle.permission}</span>
                <span className="rounded-full bg-white/5 px-2 py-1">{circle.expires}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold">Create a circle</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-400">
          Start with one subaccount, bill group, savings goal or wishlist.
        </p>
        <div className="mt-5 space-y-4">
          <Field label="Circle name" value={name} onChange={setName} placeholder="e.g. Family school fees" />
          <Field label="Purpose" value={purpose} onChange={setPurpose} placeholder="What is this space for?" />
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
              Permission
            </label>
            <select
              value={permission}
              onChange={(event) => setPermission(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
            >
              <option>View bills · contribute</option>
              <option>View goal · contribute</option>
              <option>View only · no transfers</option>
              <option>Manage circle · no personal balances</option>
            </select>
          </div>
          <Button className="w-full" onClick={createCircle}>
            Create limited circle
          </Button>
          {feedback && <p className="text-xs leading-relaxed text-teal-300">{feedback}</p>}
        </div>
      </Card>
    </div>
  )
}

function ToggleRow({
  label,
  description,
  enabled,
  onChange,
}: {
  label: string
  description: string
  enabled: boolean
  onChange: () => void
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full items-center gap-4 py-4 text-left"
      aria-pressed={enabled}
    >
      <span
        className={cn(
          'relative h-6 w-11 shrink-0 rounded-full transition',
          enabled ? 'bg-teal-400' : 'bg-slate-700',
        )}
      >
        <span
          className={cn(
            'absolute top-1 h-4 w-4 rounded-full bg-white transition',
            enabled ? 'left-6' : 'left-1',
          )}
        />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-100">{label}</span>
        <span className="mt-1 block text-xs leading-relaxed text-slate-500">{description}</span>
      </span>
    </button>
  )
}

function AccessRow({
  device,
  location,
  when,
}: {
  device: string
  location: string
  when: string
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3">
      <div>
        <p className="text-sm font-medium text-slate-200">{device}</p>
        <p className="mt-0.5 text-xs text-slate-500">{location}</p>
      </div>
      <span className="text-xs text-slate-500">{when}</span>
    </div>
  )
}

function ProfileChoice({
  title,
  name,
  detail,
  active,
  onClick,
}: {
  title: string
  name: string
  detail: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-xl border p-4 text-left transition',
        active
          ? 'border-violet-400/50 bg-violet-400/10'
          : 'border-white/10 bg-slate-950/50 hover:border-white/20',
      )}
    >
      <p className="text-xs uppercase tracking-wide text-slate-500">{title}</p>
      <p className="mt-2 font-semibold text-white">{name}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{detail}</p>
    </button>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </label>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
      />
    </div>
  )
}

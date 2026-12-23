import { Link } from 'react-router-dom'

const features = [
  {
    number: '01',
    title: 'One connected ledger',
    description:
      'See personal money, creator earnings, bills and business movement as one clear financial story.',
    accent: 'bg-[#c6ed58] text-[#32104f]',
  },
  {
    number: '02',
    title: 'Privacy with intention',
    description:
      'Keep your legal identity private while choosing what friends, clients and collaborators can see.',
    accent: 'bg-[#dbb0cf] text-[#32104f]',
  },
  {
    number: '03',
    title: 'Flexible income',
    description:
      'Route irregular income into tax, bills, savings, business and spending buckets before it disappears.',
    accent: 'bg-[#f9c940] text-[#32104f]',
  },
  {
    number: '04',
    title: 'Global-ready payments',
    description:
      'Prepare card, remittance, M-Pesa and Relay-to-Relay payment journeys with honest rail status.',
    accent: 'bg-[#e98239] text-[#fcfbfb]',
  },
  {
    number: '05',
    title: 'Shared without surrender',
    description:
      'Create circles and temporary views for a household, creative team or trusted collaborator.',
    accent: 'bg-[#c83e43] text-[#fcfbfb]',
  },
  {
    number: '06',
    title: 'Wishlists with purpose',
    description:
      'Turn goals into shareable lists with progress, priority and contributions that feel personal.',
    accent: 'bg-[#68205e] text-[#fcfbfb]',
  },
]

const steps = [
  ['01', 'Bring your roles together', 'Connect the personal, professional and creative parts of your financial life.'],
  ['02', 'Set your boundaries', 'Choose your public name, sharing permissions and safety preferences.'],
  ['03', 'Move with clarity', 'Use the same ledger to pay, save, receive, plan and understand your balance.'],
]

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#32104f] text-[#fcfbfb]">
      <section className="relative isolate min-h-screen overflow-hidden">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_12%_5%,rgba(219,176,207,0.34),transparent_30%),radial-gradient(circle_at_85%_18%,rgba(249,201,64,0.2),transparent_28%),linear-gradient(135deg,#32104f_0%,#500d50_42%,#7c174b_72%,#c83e43_100%)]" />
        <div className="absolute -left-36 top-48 -z-10 h-80 w-80 rounded-full bg-[#e98239]/30 blur-3xl" />
        <div className="absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-[#c6ed58]/20 blur-3xl" />

        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
          <Link to="/" className="group inline-flex items-center gap-3" aria-label="Project Relay home">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#c6ed58] text-sm font-black text-[#32104f] shadow-[0_0_30px_rgba(198,237,88,0.35)]">
              R
            </span>
            <span>
              <span className="block text-lg font-bold tracking-[0.18em]">RELAY.</span>
              <span className="hidden text-[10px] uppercase tracking-[0.24em] text-[#dbb0cf] sm:block">
                money, connected
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-[#f1d5e8] lg:flex">
            <a href="#features" className="transition hover:text-[#c6ed58]">Features</a>
            <a href="#how-it-works" className="transition hover:text-[#c6ed58]">How it works</a>
            <a href="#trust" className="transition hover:text-[#c6ed58]">Trust</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/login"
              className="rounded-full px-3 py-2 text-sm font-semibold text-[#fcfbfb] transition hover:bg-white/10 sm:px-4"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="rounded-full bg-[#c6ed58] px-4 py-2.5 text-sm font-bold text-[#32104f] shadow-[0_10px_30px_rgba(198,237,88,0.2)] transition hover:-translate-y-0.5 hover:bg-[#d8f57d] sm:px-5"
            >
              Get started
            </Link>
          </div>
        </nav>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-28 lg:pt-20">
          <div className="relay-rise max-w-3xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dbb0cf]/30 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f9c940] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6ed58]" />
              A calmer way to move money
            </p>
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.045em] text-[#fcfbfb] sm:text-7xl lg:text-[6.7rem]">
              Your money has more than one story.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#f1d5e8] sm:text-lg">
              Project Relay brings your personal life, creative work, shared goals and
              international payments into one private financial system.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/signup"
                className="rounded-full bg-[#f9c940] px-6 py-3.5 text-sm font-bold text-[#32104f] shadow-[0_16px_40px_rgba(249,201,64,0.22)] transition hover:-translate-y-1 hover:bg-[#fbd96a]"
              >
                Create your Relay
              </Link>
              <a
                href="#features"
                className="rounded-full border border-[#dbb0cf]/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#fcfbfb] backdrop-blur transition hover:border-[#c6ed58]/60 hover:bg-white/10"
              >
                Explore the system
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-[#dbb0cf]">
              <span><strong className="text-[#fcfbfb]">01</strong> private identity</span>
              <span><strong className="text-[#fcfbfb]">02</strong> flexible income</span>
              <span><strong className="text-[#fcfbfb]">03</strong> one ledger</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:justify-self-end">
            <div className="absolute -left-10 top-10 h-44 w-44 rounded-full bg-[#c6ed58]/25 blur-3xl" />
            <div className="absolute -right-12 bottom-4 h-56 w-56 rounded-full bg-[#dbb0cf]/30 blur-3xl" />

            <div className="relay-float relative overflow-hidden rounded-[2.25rem] border border-white/25 bg-white/10 p-5 shadow-[0_30px_100px_rgba(24,4,38,0.4)] backdrop-blur-2xl sm:p-7">
              <div className="absolute -right-28 -top-32 h-72 w-72 rounded-full border border-[#dbb0cf]/30 bg-gradient-to-br from-[#dbb0cf]/30 via-[#68205e]/10 to-transparent blur-sm" />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#dbb0cf]">Relay balance</p>
                  <p className="mt-2 text-xs text-[#f1d5e8]">All roles, one view</p>
                </div>
                <span className="rounded-full border border-[#c6ed58]/40 bg-[#c6ed58]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#d8f57d]">
                  Secure
                </span>
              </div>

              <div className="relative mt-12">
                <p className="font-serif text-5xl tracking-[-0.04em] text-[#fcfbfb] sm:text-6xl">KES 1,873,574</p>
                <div className="mt-3 flex items-center gap-2 text-sm text-[#d8f57d]">
                  <span className="h-2 w-2 rounded-full bg-[#c6ed58]" />
                  Available across 7 subaccounts
                </div>
              </div>

              <div className="relative mt-12 grid grid-cols-3 gap-2">
                {[
                  ['KES 339,700', 'money in'],
                  ['KES 200,000', 'reserved'],
                  ['7', 'subaccounts'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-[#32104f]/35 p-3">
                    <p className="text-sm font-semibold text-[#fcfbfb]">{value}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#dbb0cf]">{label}</p>
                  </div>
                ))}
              </div>

              <div className="relative mt-4 rounded-2xl border border-[#f9c940]/25 bg-[#f9c940]/10 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#fbd96a]">This month</span>
                  <span className="text-[#f1d5e8]">+18.4%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#32104f]/50">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#f9c940] to-[#e98239]" />
                </div>
              </div>
            </div>

            <div className="relay-rise relay-delay-2 absolute -left-5 top-20 hidden rounded-2xl border border-white/20 bg-[#fcfbfb]/10 px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#dbb0cf]">Private by design</p>
              <p className="mt-1 text-sm font-semibold text-[#fcfbfb]">Stage name visible</p>
            </div>
            <div className="relay-rise relay-delay-3 absolute -right-5 bottom-16 hidden rounded-2xl border border-[#c6ed58]/30 bg-[#c6ed58]/15 px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#32104f]/70">Signal</p>
              <p className="mt-1 text-sm font-semibold text-[#f0ffc7]">Ledger reconciled</p>
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 pb-8 text-xs uppercase tracking-[0.2em] text-[#dbb0cf] sm:px-8 lg:px-12">
          <span className="h-px w-10 bg-[#dbb0cf]/40" />
          Scroll to see the system
        </div>
      </section>

      <section id="features" className="bg-[#fcfbfb] px-5 py-24 text-[#32104f] sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7c174b]">The Relay system</p>
              <h2 className="mt-5 max-w-lg font-serif text-5xl leading-[0.98] tracking-[-0.04em] sm:text-6xl">
                Banking that understands the whole picture.
              </h2>
            </div>
            <div>
              <p className="max-w-2xl text-lg leading-8 text-[#68205e]">
                Your life does not fit inside one account label. Relay makes room for
                the personal, professional and private versions of you—without turning
                money into another social feed.
              </p>
              <div className="mt-8 h-px bg-[#dbb0cf]" />
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.number}
                className="relay-rise group rounded-[1.75rem] border border-[#ead9e5] bg-white p-6 shadow-[0_16px_45px_rgba(80,13,80,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(80,13,80,0.14)]"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full px-3 text-xs font-bold ${feature.accent}`}>
                  {feature.number}
                </span>
                <h3 className="mt-12 text-2xl font-semibold tracking-tight text-[#32104f]">{feature.title}</h3>
                <p className="mt-4 leading-7 text-[#7c174b]">{feature.description}</p>
                <div className="mt-8 h-1 w-12 rounded-full bg-gradient-to-r from-[#f9c940] via-[#e98239] to-[#68205e] transition-all duration-300 group-hover:w-24" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-[#f8edf5] px-5 py-24 text-[#32104f] sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c83e43]">How it works</p>
              <h2 className="mt-5 font-serif text-5xl leading-none tracking-[-0.04em] sm:text-6xl">
                From scattered to connected.
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-[#68205e]">
              Relay is designed around the decisions people actually make: who gets
              access, where income should go, and what a balance really means.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, description]) => (
              <div key={number} className="relative overflow-hidden rounded-[1.75rem] bg-[#32104f] p-7 text-[#fcfbfb]">
                <span className="font-serif text-6xl text-[#dbb0cf]/50">{number}</span>
                <h3 className="mt-12 text-2xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-[#dbb0cf]">{description}</p>
                <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-[#c6ed58]/15 blur-2xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="relative overflow-hidden bg-[#500d50] px-5 py-24 text-[#fcfbfb] sm:px-8 lg:px-12 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,rgba(249,201,64,0.22),transparent_28%),radial-gradient(circle_at_10%_90%,rgba(219,176,207,0.18),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f9c940]">Trust is a feature</p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              More control. Less exposure.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#dbb0cf]">
              Keep your legal identity private, share only the financial context that
              matters, and see the reasoning behind every available balance.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['Identity Firewall', 'Stage name in public. Legal identity verified privately.'],
              ['Relay Shield', 'Quick lock, neutral alerts and new-recipient warnings.'],
              ['Explainable ledger', 'Every balance answers: where did this come from?'],
              ['Portable data', 'Export statements, income reports and history anytime.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-[#dbb0cf]/20 bg-white/10 p-5 backdrop-blur">
                <div className="mb-8 h-2 w-2 rounded-full bg-[#c6ed58] shadow-[0_0_18px_rgba(198,237,88,0.8)]" />
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#dbb0cf]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#32104f] px-5 py-24 text-center text-[#fcfbfb] sm:px-8 lg:px-12 lg:py-32">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f9c940]">Your next move</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] sm:text-7xl">
          Make your financial life feel like it belongs together.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#dbb0cf]">
          Start with the Relay preview, then shape the system around the life you
          actually live.
        </p>
        <Link
          to="/signup"
          className="mt-9 inline-flex rounded-full bg-[#c6ed58] px-7 py-3.5 text-sm font-bold text-[#32104f] transition hover:-translate-y-1 hover:bg-[#d8f57d]"
        >
          Enter Project Relay
        </Link>
      </section>

      <footer className="border-t border-white/10 bg-[#1c082b] px-5 py-8 text-[#dbb0cf] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#c6ed58] text-xs font-black text-[#32104f]">R</span>
            <span className="font-semibold tracking-[0.16em] text-[#fcfbfb]">RELAY.</span>
          </div>
          <p>Money, identity and work—connected with intention.</p>
          <div className="flex gap-5">
            <Link to="/login" className="transition hover:text-[#c6ed58]">Log in</Link>
            <Link to="/signup" className="transition hover:text-[#c6ed58]">Sign up</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}

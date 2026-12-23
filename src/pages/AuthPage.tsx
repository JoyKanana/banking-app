import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

type AuthMode = 'login' | 'signup'

type AuthPageProps = {
  mode: AuthMode
}

export function AuthPage({ mode }: AuthPageProps) {
  const navigate = useNavigate()
  const isSignup = mode === 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (isSignup && name.trim().length < 2) {
      setError('Enter the name you want to use for this preview.')
      return
    }

    if (!email.includes('@')) {
      setError('Enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setError('Use at least 8 characters for your password.')
      return
    }

    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-[#32104f] text-[#fcfbfb]">
      <div className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative hidden overflow-hidden p-10 lg:flex lg:flex-col lg:justify-between lg:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(219,176,207,0.34),transparent_32%),radial-gradient(circle_at_85%_85%,rgba(249,201,64,0.18),transparent_30%),linear-gradient(145deg,#32104f_0%,#500d50_45%,#7c174b_100%)]" />
          <div className="relative">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#c6ed58] text-sm font-black text-[#32104f]">R</span>
              <span className="text-lg font-bold tracking-[0.18em]">RELAY.</span>
            </Link>
          </div>

          <div className="relative max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f9c940]">
              {isSignup ? 'Start with intention' : 'Welcome back'}
            </p>
            <h1 className="mt-5 font-serif text-6xl leading-[0.94] tracking-[-0.05em]">
              {isSignup ? 'Make room for every version of you.' : 'Your connected financial life is waiting.'}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-[#dbb0cf]">
              Project Relay keeps your identity, income, connections and goals in
              one calm, private system.
            </p>
          </div>

          <div className="relative flex items-center gap-3 text-sm text-[#dbb0cf]">
            <span className="h-2 w-2 rounded-full bg-[#c6ed58] shadow-[0_0_18px_rgba(198,237,88,0.8)]" />
            Demo preview · real features, sandbox rails
          </div>

          <div className="relay-float absolute right-14 top-1/3 h-24 w-24 rounded-[2rem] border border-[#dbb0cf]/25 bg-gradient-to-br from-[#f9c940]/60 via-[#e98239]/30 to-[#68205e]/50 shadow-2xl blur-[0.2px]" />
          <div className="relay-float absolute bottom-24 right-32 h-14 w-14 rounded-full border border-[#c6ed58]/30 bg-[#c6ed58]/25 blur-sm" />
        </section>

        <section className="flex min-h-screen items-center justify-center bg-[#fcfbfb] px-5 py-10 text-[#32104f] sm:px-8">
          <div className="w-full max-w-md">
            <div className="mb-10 flex items-center justify-between lg:hidden">
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c6ed58] text-sm font-black text-[#32104f]">R</span>
                <span className="text-lg font-bold tracking-[0.18em]">RELAY.</span>
              </Link>
              <Link to="/" className="text-sm font-semibold text-[#7c174b]">Back home</Link>
            </div>

            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c83e43]">
                {isSignup ? 'Create an account' : 'Access your account'}
              </p>
              <h2 className="mt-3 font-serif text-5xl leading-none tracking-[-0.04em]">
                {isSignup ? 'Create your Relay.' : 'Log in to Relay.'}
              </h2>
              <p className="mt-4 leading-7 text-[#68205e]">
                {isSignup
                  ? 'Build a private financial home for your money, work and connections.'
                  : 'Pick up where your money, identity and work move together.'}
              </p>
            </div>

            {submitted ? (
              <div className="rounded-[1.75rem] border border-[#c6ed58]/60 bg-[#f0ffc7] p-6 text-[#32104f] shadow-[0_18px_50px_rgba(80,13,80,0.12)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c6ed58] text-xl">✓</div>
                <h3 className="mt-5 text-xl font-bold">Preview ready</h3>
                <p className="mt-2 leading-7 text-[#68205e]">
                  This frontend is running with Relay demo data. Production
                  authentication still needs to be connected to the backend.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="mt-6 w-full rounded-xl bg-[#32104f] px-4 py-3 text-sm font-bold text-[#fcfbfb] transition hover:bg-[#500d50]"
                >
                  Enter the dashboard
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {isSignup && (
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">Name</span>
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                      className="w-full rounded-xl border border-[#dbb0cf] bg-white px-4 py-3 text-[#32104f] outline-none transition placeholder:text-[#a54567]/70 focus:border-[#7c174b] focus:ring-4 focus:ring-[#dbb0cf]/30"
                      placeholder="Your display name"
                    />
                  </label>
                )}

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">
                    {isSignup ? 'Email address' : 'Email or username'}
                  </span>
                  <input
                    type={isSignup ? 'email' : 'text'}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete={isSignup ? 'email' : 'username'}
                    className="w-full rounded-xl border border-[#dbb0cf] bg-white px-4 py-3 text-[#32104f] outline-none transition placeholder:text-[#a54567]/70 focus:border-[#7c174b] focus:ring-4 focus:ring-[#dbb0cf]/30"
                    placeholder={isSignup ? 'you@example.com' : 'amina.money'}
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Password</span>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      autoComplete={isSignup ? 'new-password' : 'current-password'}
                      className="w-full rounded-xl border border-[#dbb0cf] bg-white px-4 py-3 pr-24 text-[#32104f] outline-none transition placeholder:text-[#a54567]/70 focus:border-[#7c174b] focus:ring-4 focus:ring-[#dbb0cf]/30"
                      placeholder="At least 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#7c174b] hover:text-[#c83e43]"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </label>

                {!isSignup && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setError('Password recovery will connect to the production auth service.')}
                      className="text-sm font-semibold text-[#7c174b] hover:text-[#c83e43]"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {error && (
                  <p role="alert" className="rounded-xl border border-[#c83e43]/30 bg-[#fde1df] px-4 py-3 text-sm font-medium text-[#7c174b]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#c6ed58] px-4 py-3.5 text-sm font-bold text-[#32104f] shadow-[0_12px_30px_rgba(198,237,88,0.24)] transition hover:-translate-y-0.5 hover:bg-[#d8f57d]"
                >
                  {isSignup ? 'Create preview account' : 'Continue to demo'}
                </button>

                <p className="text-center text-xs leading-6 text-[#a54567]">
                  Demo preview only. No real credentials are stored or transmitted.
                </p>
              </form>
            )}

            <p className="mt-8 text-center text-sm text-[#68205e]">
              {isSignup ? 'Already have a Relay?' : 'New to Relay?'}{' '}
              <Link
                to={isSignup ? '/login' : '/signup'}
                className="font-bold text-[#7c174b] underline decoration-[#f9c940] decoration-2 underline-offset-4 hover:text-[#c83e43]"
              >
                {isSignup ? 'Log in' : 'Create an account'}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

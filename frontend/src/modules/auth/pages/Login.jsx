import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Field from '../../../shared/components/Field'
import PasswordInput from '../../../shared/components/PasswordInput'
import { ALLOW_PUBLIC_REGISTRATION } from '../../../shared/config/features'
import { input, primary } from '../../../shared/styles/classes'
import { useAuth } from '../authContext'
import AuthLayout from '../components/AuthLayout'
import FormMessage from '../components/FormMessage'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      // On success the GuestOnly guard sends the user to /dashboard.
      await login({ email, password, remember })
    } catch (problem) {
      setError(problem.message)
    }
  }

  return (
    <AuthLayout
      eyebrow="WORKSPACE ACCESS"
      title="Welcome back"
      subtitle="Sign in to your Relivio workspace."
    >
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Field label="Email address">
          <input
            className={input}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field label="Password">
          <PasswordInput
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        <div className="-my-2 flex flex-wrap items-center justify-between gap-x-3">
          <label className="flex min-h-11 items-center gap-2 text-muted">
            <input
              type="checkbox"
              className="size-4 accent-[#2864c5]"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="inline-flex min-h-11 items-center font-semibold text-action hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <FormMessage error={error} />
        <button className={`${primary} min-h-12 w-full`}>
          Sign in <ArrowRight size={17} />
        </button>
      </form>

      {ALLOW_PUBLIC_REGISTRATION && (
        <div className="mt-2 text-center text-muted">
          New to Relivio?{' '}
          <Link
            to="/register"
            className="inline-flex min-h-11 items-center font-bold text-action hover:underline"
          >
            Create an account
          </Link>
        </div>
      )}
    </AuthLayout>
  )
}
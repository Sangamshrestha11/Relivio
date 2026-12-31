import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Field from '../../../shared/components/Field'
import { input, primary, secondary } from '../../../shared/styles/classes'
import AuthLayout from '../components/AuthLayout'
import FormMessage from '../components/FormMessage'
import { requestPasswordReset } from '../services/authService'

export default function ForgotPassword() {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    setError('')
    setSuccess('')
    try {
      await requestPasswordReset(email)
      setSuccess('Demo reset instructions are ready. No email was sent.')
    } catch (problem) {
      setError(problem.message)
    }
  }

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your email to start a simulated password reset."
    >
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Field label="Email address">
          <input
            className={input}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </Field>
        <FormMessage error={error} success={success} />
        <button className={`${primary} min-h-12 w-full`}>
          Send Reset Instructions <ArrowRight size={17} />
        </button>
      </form>
      <div className="mt-2 text-center">
        <Link
          to="/login"
          className="inline-flex min-h-11 items-center font-bold text-action hover:underline"
        >
          Back to login
        </Link>
        {success && (
          <Link to="/reset-password" className={`${secondary} ml-2`}>
            Continue to reset
          </Link>
        )}
      </div>
    </AuthLayout>
  )
}

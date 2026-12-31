import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Field from '../../../shared/components/Field'
import PasswordInput from '../../../shared/components/PasswordInput'
import { input, primary } from '../../../shared/styles/classes'
import AuthLayout from '../components/AuthLayout'
import FormMessage from '../components/FormMessage'
import { register } from '../services/authService'

export default function Register() {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setError('')
    setSuccess('')
    try {
      if (values.password !== values.confirm) throw new Error('Passwords do not match.')
      await register(values)
      form.reset()
      setSuccess('Account created. You can now sign in as a General User.')
    } catch (problem) {
      setError(problem.message)
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Register to submit and track your relief requests."
    >
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Field label="Full name">
          <input className={input} name="name" autoComplete="name" placeholder="Your full name" required />
        </Field>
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
        <Field label="Phone number">
          <input
            className={input}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+977 98XXXXXXXX"
            pattern={'\\+?[0-9][0-9\\s]{6,19}'}
            title="Use digits and spaces, with an optional + at the start"
            required
          />
        </Field>
        <Field label="Password">
          <PasswordInput
            name="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="At least 8 characters"
          />
        </Field>
        <Field label="Confirm password">
          <PasswordInput
            name="confirm"
            autoComplete="new-password"
            minLength={8}
            placeholder="Repeat password"
          />
        </Field>
        <FormMessage error={error} success={success} />
        <button className={`${primary} min-h-12 w-full`}>
          Create account <ArrowRight size={17} />
        </button>
      </form>
      <div className="mt-2 text-center text-muted">
        Already have an account?{' '}
        <Link
          to="/login"
          className="inline-flex min-h-11 items-center font-bold text-action hover:underline"
        >
          Sign in
        </Link>
      </div>
    </AuthLayout>
  )
}

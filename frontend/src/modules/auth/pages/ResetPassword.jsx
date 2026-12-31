import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Field from '../../../shared/components/Field'
import PasswordInput from '../../../shared/components/PasswordInput'
import { primary } from '../../../shared/styles/classes'
import AuthLayout from '../components/AuthLayout'
import FormMessage from '../components/FormMessage'
import { resetPassword } from '../services/authService'

export default function ResetPassword() {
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
      await resetPassword(values.password)
      form.reset()
      setSuccess('Password updated. You can now sign in.')
    } catch (problem) {
      setError(problem.message)
    }
  }

  return (
    <AuthLayout title="Reset password" subtitle="Choose a new password for your prototype account.">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Field label="New password">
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
          Reset Password <ArrowRight size={17} />
        </button>
      </form>
      <div className="mt-2 text-center">
        <Link
          to="/login"
          className="inline-flex min-h-11 items-center font-bold text-action hover:underline"
        >
          Back to login
        </Link>
      </div>
    </AuthLayout>
  )
}

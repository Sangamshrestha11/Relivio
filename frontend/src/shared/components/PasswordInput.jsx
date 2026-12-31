import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { input } from '../styles/classes'

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false)
  return (
    <span className="relative block">
      <input {...props} className={`${input} pr-12`} type={visible ? 'text' : 'password'} required />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        className="absolute top-0 right-0 grid size-11 place-items-center rounded-lg text-muted"
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </span>
  )
}

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { iconButton, panel } from '../styles/classes'

// Small success message that disappears after 4 seconds.
export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [message, onClose])

  if (!message) return null
  return (
    <div
      role="status"
      className={`${panel} fixed right-4 bottom-4 z-50 flex max-w-[calc(100%-2rem)] items-center gap-3 border-l-4 border-l-[#24966b] p-2 pl-4 font-semibold`}
    >
      <span>{message}</span>
      <button type="button" className={iconButton} aria-label="Dismiss message" onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  )
}
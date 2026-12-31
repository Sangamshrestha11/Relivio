import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { iconButton, panel } from '../styles/classes'

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className={`${panel} fixed inset-0 m-auto max-h-[88vh] w-[min(94vw,620px)] overflow-auto p-5 text-ink sm:p-6`}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 id="dialog-title" className="text-xl font-bold">
          {title}
        </h2>
        <button type="button" className={iconButton} aria-label="Close dialog" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      {children}
    </dialog>
  )
}

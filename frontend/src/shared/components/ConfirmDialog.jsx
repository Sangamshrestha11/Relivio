import { primary, secondary } from '../styles/classes'
import Modal from './Modal'

// Asks "are you sure?" before something that cannot be undone.
export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className="mb-5 text-muted">{message}</p>
      <div className="flex flex-wrap justify-end gap-2">
        <button type="button" className={secondary} onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className={`${primary} bg-[#b3303a]! hover:bg-[#8f252e]!`}
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
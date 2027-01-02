import Badge from '../../../shared/components/Badge'
import Modal from '../../../shared/components/Modal'
import { secondary } from '../../../shared/styles/classes'
import { formatDate } from '../../../shared/utils/format'

export default function DisasterDetails({ disaster, onEdit, onClose }) {
  const details = [
    ['Disaster name', disaster.title],
    ['Disaster type', disaster.category],
    ['District', disaster.district],
    ['Municipality / location', disaster.location],
    ['Reported date', formatDate(disaster.date)],
    ['Severity', <Badge key="severity" value={disaster.severity} />],
    ['Status', <Badge key="status" value={disaster.status} />],
  ]

  return (
    <Modal title={`Disaster · ${disaster.id}`} onClose={onClose}>
      <dl className="grid gap-4 sm:grid-cols-2">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="font-semibold text-muted">{label}</dt>
            <dd className="mt-1 break-words">{value}</dd>
          </div>
        ))}
        <div className="sm:col-span-2">
          <dt className="font-semibold text-muted">Description</dt>
          <dd className="mt-1 break-words whitespace-pre-line">{disaster.description}</dd>
        </div>
      </dl>
      <div className="mt-5 flex justify-end">
        <button type="button" className={secondary} onClick={onEdit}>
          Edit Disaster
        </button>
      </div>
    </Modal>
  )
}
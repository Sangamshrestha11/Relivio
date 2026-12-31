import { Activity } from 'lucide-react'
import { formatDate } from '../utils/format'

export default function NotificationList({ list, empty = 'No updates yet.' }) {
  if (!list.length) return <p className="py-3 text-muted">{empty}</p>
  return (
    <ul className="divide-y divide-line">
      {list.map((item) => (
        <li key={item.id} className="flex gap-3 py-3">
          <Activity size={17} className="mt-1 shrink-0 text-action" />
          <div>
            <p className="font-semibold">{item.summary}</p>
            <p className="text-sm text-muted">{formatDate(item.date)}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

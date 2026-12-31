import { panel } from '../../../shared/styles/classes'
import { formatNumber } from '../../../shared/utils/format'

const shades = [
  'bg-soft text-action',
  'bg-[#fbe7e7] text-[#942d34]',
  'bg-[#dcf4e8] text-[#146344]',
  'bg-[#ffedd7] text-[#854205]',
]

export default function StatCard({ label, value, Icon, index }) {
  return (
    <div className={`${panel} min-w-0 p-4`}>
      <span
        className={`mb-3 grid size-10 place-items-center rounded-lg ${shades[index % shades.length]}`}
      >
        <Icon size={19} />
      </span>
      <p className="text-sm font-semibold text-muted">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tracking-tight">
        {typeof value === 'number' ? formatNumber(value) : value}
      </p>
    </div>
  )
}

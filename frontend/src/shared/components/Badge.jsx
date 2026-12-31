const red = 'bg-[#fbe7e7] text-[#942d34]'
const orange = 'bg-[#ffedd7] text-[#854205]'
const yellow = 'bg-[#fff2cf] text-[#725000]'
const green = 'bg-[#dcf4e8] text-[#146344]'

const colors = {
  Critical: red,
  Rejected: red,
  High: orange,
  Delayed: orange,
  'Low stock': orange,
  Moderate: yellow,
  Delivered: green,
  Approved: green,
  Active: green,
  Available: green,
}

export default function Badge({ value }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
        colors[value] ?? 'bg-soft text-action'
      }`}
    >
      {value || '—'}
    </span>
  )
}

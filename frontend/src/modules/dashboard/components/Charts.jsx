import { panel } from '../../../shared/styles/classes'
import { formatNumber } from '../../../shared/utils/format'

// Horizontal bars. rows: [label, value] or [label, value, comparison]
export function BarChart({ title, rows }) {
  const max = Math.max(1, ...rows.flatMap((row) => row.slice(1)))
  return (
    <section className={`${panel} min-w-0 p-5`}>
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {rows.map(([label, value, comparison]) => (
        <div className="mb-3" key={label}>
          <div className="mb-1 flex justify-between gap-4">
            <span>{label}</span>
            <span className="text-muted">
              {formatNumber(value)}
              {comparison !== undefined && ` / ${formatNumber(comparison)}`}
            </span>
          </div>
          <div className="grid gap-1">
            <div className="h-2 rounded-full bg-[#2864c5]" style={{ width: `${(value / max) * 100}%` }} />
            {comparison !== undefined && (
              <div
                className="h-2 rounded-full bg-[#24966b]"
                style={{ width: `${(comparison / max) * 100}%` }}
              />
            )}
          </div>
        </div>
      ))}
    </section>
  )
}

const colors = ['#2864c5', '#24966b', '#d99a32', '#8b66ce', '#d94b4b', '#5b779b']

// Doughnut chart. rows: [label, value]
export function DonutChart({ title, rows }) {
  const total = rows.reduce((sum, row) => sum + row[1], 0)
  const stops = rows.map(([, value], index) => {
    const before = rows.slice(0, index).reduce((sum, row) => sum + row[1], 0)
    return `${colors[index % colors.length]} ${(before / total) * 100}% ${((before + value) / total) * 100}%`
  })
  return (
    <section className={`${panel} p-5`}>
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      <div className="flex flex-wrap items-center gap-5">
        <div
          role="img"
          aria-label={`${title}: ${total} total`}
          className="grid size-28 shrink-0 place-items-center rounded-full"
          style={{ background: total ? `conic-gradient(${stops.join(',')})` : 'var(--line)' }}
        >
          <span className="grid size-19 place-items-center rounded-full bg-surface font-bold">
            {formatNumber(total)}
          </span>
        </div>
        <ul className="grid flex-1 gap-2">
          {rows.map(([label, value], index) => (
            <li key={label} className="flex items-center gap-2">
              <i
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: colors[index % colors.length] }}
              />
              {label}
              <strong className="ml-auto">{formatNumber(value)}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Line chart for six weekly totals. rows: [label, value]
export function TrendChart({ title, rows }) {
  const peak = Math.max(1, ...rows.map((row) => row[1]))
  const points = rows.map(([, value], index) => [25 + index * 83, 112 - (value / peak) * 84])
  return (
    <section className={`${panel} min-w-0 p-5`}>
      <h2 className="text-lg font-bold">{title}</h2>
      <svg
        role="img"
        aria-label={rows.map(([label, value]) => `${label}: ${value}`).join(', ')}
        viewBox="0 0 466 135"
        className="mt-2 w-full text-action"
      >
        <path d="M25 28H440 M25 70H440 M25 112H440" stroke="var(--line)" strokeDasharray="4 4" />
        <polyline
          points={points.map((point) => point.join(',')).join(' ')}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        {points.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="currentColor" />
        ))}
      </svg>
      <div className="grid grid-cols-6 gap-1 text-center text-xs text-muted">
        {rows.map(([label, value]) => (
          <div key={label}>
            {label}
            <br />
            {formatNumber(value)}
          </div>
        ))}
      </div>
    </section>
  )
}

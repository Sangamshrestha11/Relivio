// Date as YYYY-MM-DD, offset by a number of days from today.
export function dateFromToday(days = 0) {
  const value = new Date()
  value.setDate(value.getDate() + days)
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${value.getFullYear()}-${month}-${day}`
}

const show = (value, options) => new Date(`${value}T12:00:00`).toLocaleDateString('en-GB', options)

export const formatDate = (value) =>
  value ? show(value, { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

export const formatShortDate = (value) => show(value, { day: 'numeric', month: 'short' })

export const formatNumber = (value) => Number(value).toLocaleString('en-GB')

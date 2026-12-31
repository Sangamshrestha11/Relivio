import { dateFromToday, formatShortDate } from '../utils/format'

// Returns only the records this user should see.
export function scopeRecords(data, key, user) {
  const rows = data[key]
  if (user.role === 'user' && key === 'requests') return rows.filter((row) => row.owner === user.id)
  if (user.role === 'field' && key === 'requests') return rows.filter((row) => row.owner === user.id)
  if (user.role === 'field' && ['areas', 'deliveries'].includes(key)) {
    return rows.filter((row) => row.assignee === user.id)
  }
  return rows
}

export const isLowStock = (item) => item.quantity <= item.minimum

export function getNotifications(data, user) {
  if (['user', 'field'].includes(user.role)) {
    return scopeRecords(data, 'requests', user)
      .slice(0, 4)
      .map((row) => ({ id: row.id, summary: `${row.title} · ${row.status}`, date: row.date }))
  }
  if (user.role === 'warehouse') {
    return data.inventory.filter(isLowStock).map((row) => ({
      id: row.id,
      summary: `Low stock: ${row.resource} · ${data.warehouses.find((w) => w.id === row.warehouse)?.name}`,
      date: dateFromToday(),
    }))
  }
  return data.disasters
    .filter((row) => row.status === 'Active')
    .map((row) => ({ id: row.id, summary: `${row.title} · ${row.severity} priority`, date: row.date }))
}

// Adds up stock of one resource across all warehouses.
export const totalStock = (data, resource) =>
  data.inventory
    .filter((row) => row.resource === resource)
    .reduce((sum, row) => sum + row.quantity, 0)

// Groups records into the last six weeks for the trend chart: [label, total].
export function weeklyTotals(rows, getValue = () => 1) {
  return Array.from({ length: 6 }, (_, index) => {
    const end = dateFromToday(-7 * (5 - index))
    const start = dateFromToday(-7 * (5 - index) - 6)
    const total = rows
      .filter((row) => row.date >= start && row.date <= end)
      .reduce((sum, row) => sum + getValue(row), 0)
    return [formatShortDate(end), total]
  })
}

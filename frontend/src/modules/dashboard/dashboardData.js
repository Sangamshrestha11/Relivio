import {
  Activity,
  ClipboardList,
  MapPin,
  Package,
  Route,
  ShieldCheck,
  TriangleAlert,
  Truck,
  Users,
  Warehouse,
} from 'lucide-react'
import { estimateDemand, planning } from '../../shared/config/planning'
import { isLowStock, scopeRecords, totalStock } from '../../shared/data/selectors'
import { formatNumber } from '../../shared/utils/format'
import { countUsers } from '../auth/services/authService'

const count = (rows, key, ...values) => rows.filter((row) => values.includes(row[key])).length

// Works out everything the dashboard needs for this user.
export function getSummary(data, user) {
  const requests = scopeRecords(data, 'requests', user)
  const areas = scopeRecords(data, 'areas', user)
  return {
    requests,
    areas,
    deliveries: scopeRecords(data, 'deliveries', user),
    pending: requests.filter((row) => ['Submitted', 'Under Review'].includes(row.status)),
    activeDisasters: data.disasters.filter((row) => row.status === 'Active'),
    population: areas.reduce((sum, area) => sum + area.population, 0),
  }
}

// Summary cards for each role: [label, value, icon]
export function getStats(data, user, summary) {
  const { requests, areas, deliveries, pending, activeDisasters, population } = summary
  const moving = count(deliveries, 'status', 'In Transit', 'Delayed')
  const stockLines = `${data.inventory.filter((item) => item.quantity > 0).length} lines`

  switch (user.role) {
    case 'admin':
      return [
        ['Total users', countUsers(), Users],
        ['Active disasters', activeDisasters.length, TriangleAlert],
        ['Affected population', population, MapPin],
        ['Pending requests', pending.length, ClipboardList],
        ['Available inventory', stockLines, Package],
        ['Active deliveries', moving, Truck],
      ]
    case 'operations': {
      const water = planning.find((item) => item.resource === 'Water')
      const waterDemand = estimateDemand(population, water)
      const waterUnmet = Math.max(0, waterDemand - totalStock(data, 'Water'))
      return [
        ['Active disasters', activeDisasters.length, TriangleAlert],
        ['Affected population', population, MapPin],
        ['Pending requests', pending.length, ClipboardList],
        ['Estimated water demand', `${formatNumber(waterDemand)} L`, Package],
        ['Approved allocations', count(data.allocations, 'status', 'Approved'), ShieldCheck],
        ['Unmet water estimate', `${formatNumber(waterUnmet)} L`, Activity],
      ]
    }
    case 'warehouse':
      return [
        ['Total warehouses', data.warehouses.length, Warehouse],
        ['Inventory in stock', stockLines, Package],
        ['Low-stock alerts', data.inventory.filter(isLowStock).length, TriangleAlert],
        ['Stock-in records', count(data.movements, 'type', 'Stock-In'), Activity],
        ['Stock-out records', count(data.movements, 'type', 'Stock-Out'), Package],
        ['Assigned vehicles', count(data.vehicles, 'status', 'Assigned'), Truck],
        ['Pending deliveries', deliveries.filter((row) => row.status !== 'Delivered').length, Route],
      ]
    case 'field':
      return [
        ['Assigned areas', areas.length, MapPin],
        ['Reported disaster impacts', areas.length, TriangleAlert],
        ['High-priority updates', count(areas, 'severity', 'High', 'Critical'), Activity],
        ['Submitted requests', requests.length, ClipboardList],
        ['Approved requests', count(requests, 'status', 'Approved'), ShieldCheck],
        ['Ongoing deliveries', moving, Truck],
      ]
    default:
      return [
        ['Total submitted', requests.length, ClipboardList],
        ['Pending requests', pending.length, Activity],
        ['Approved requests', count(requests, 'status', 'Approved'), ShieldCheck],
        ['Delivered requests', count(requests, 'status', 'Delivered'), Truck],
      ]
  }
}

// Main button in the welcome banner.
export const quickActions = {
  admin: ['/disasters', 'Manage Disasters'],
  operations: ['/allocation', 'Open Allocation Workspace'],
  warehouse: ['/warehouses', 'Manage Inventory'],
  field: ['/areas', 'Report Disaster Impact'],
  user: ['/requests', 'Submit New Resource Request'],
}

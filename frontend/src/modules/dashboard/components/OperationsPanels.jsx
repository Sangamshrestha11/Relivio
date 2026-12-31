import { TriangleAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../../app/themeContext'
import Badge from '../../../shared/components/Badge'
import NepalMap from '../../../shared/components/NepalMap'
import NotificationList from '../../../shared/components/NotificationList'
import { estimateDemand, planning } from '../../../shared/config/planning'
import { totalStock, weeklyTotals } from '../../../shared/data/selectors'
import { panel, secondary } from '../../../shared/styles/classes'
import { BarChart, DonutChart, TrendChart } from './Charts'
import TablePanel from './TablePanel'

// Dashboard body for the Administrator and Operations Coordinator.
export default function OperationsPanels({ role, data, summary, notifications }) {
  const { dark } = useTheme()
  const isOperations = role === 'operations'

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <section className={`${panel} p-4`}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold">Disaster situation overview</h2>
              <p className="text-muted">Illustrative monitoring map · Nepal</p>
            </div>
            <Link className={secondary} to="/areas">
              Affected Areas
            </Link>
          </div>
          <NepalMap
            dark={dark}
            id="dashboard-map"
            districts={summary.areas.map((area) => area.district)}
          />
        </section>

        <section className={`${panel} p-4`}>
          <h2 className="mb-2 text-lg font-bold">Emergency alerts</h2>
          <ul className="divide-y divide-line">
            {summary.activeDisasters.map((disaster) => (
              <li key={disaster.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <Link
                  to="/disasters"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-action hover:underline"
                >
                  <TriangleAlert size={16} />
                  {disaster.title}
                </Link>
                <Badge value={disaster.severity} />
              </li>
            ))}
          </ul>
          {!summary.activeDisasters.length && <p className="text-muted">No active disasters.</p>}
          <h2 className="mt-4 text-lg font-bold">Recent activity</h2>
          <NotificationList list={notifications.slice(0, 3)} />
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {isOperations ? (
          <BarChart
            title="Estimated demand (blue) vs stock (green)"
            rows={planning.map((item) => [
              `${item.resource} (${item.unit})`,
              estimateDemand(summary.population, item),
              totalStock(data, item.resource),
            ])}
          />
        ) : (
          <DonutChart
            title="Recorded deliveries by resource"
            rows={planning.map(({ resource }) => [
              resource,
              data.deliveries.filter((delivery) => delivery.resource === resource).length,
            ])}
          />
        )}
        <TrendChart
          title={isOperations ? 'Disaster impact trend' : 'Disaster reports · last six weeks'}
          rows={
            isOperations
              ? weeklyTotals(summary.areas, (area) => area.population)
              : weeklyTotals(data.disasters)
          }
        />
      </div>

      {isOperations && (
        <DonutChart
          title="Allocation decision status"
          rows={['Approved', 'Rejected', 'Unmet'].map((status) => [
            status,
            data.allocations.filter((allocation) => allocation.status === status).length,
          ])}
        />
      )}

      <TablePanel
        title="Pending approvals"
        linkTo="/requests"
        linkLabel="Review Requests"
        show={['id', 'title', 'district', 'urgency', 'status']}
        rows={summary.pending.slice(0, 5)}
      />
      <TablePanel
        title={isOperations ? 'Allocation recommendations & decisions' : 'Recent resource allocations'}
        linkTo="/allocation"
        linkLabel="View Allocation Workspace"
        show={['id', 'warehouse', 'district', 'resource', 'quantity', 'unmet', 'priority', 'status']}
        rows={data.allocations.slice(0, 5)}
      />
    </>
  )
}

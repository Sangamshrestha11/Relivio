import NotificationList from '../../../shared/components/NotificationList'
import { planning } from '../../../shared/config/planning'
import { totalStock } from '../../../shared/data/selectors'
import { panel } from '../../../shared/styles/classes'
import { BarChart } from './Charts'
import TablePanel from './TablePanel'

export default function WarehousePanels({ data, notifications }) {
  return (
    <>
      <BarChart
        title="Current stock by resource"
        rows={planning.map(({ resource, unit }) => [
          `${resource} (${unit})`,
          totalStock(data, resource),
        ])}
      />
      <TablePanel
        title="Recent stock movements"
        show={['id', 'resource', 'warehouse', 'type', 'quantity', 'date']}
        rows={data.movements.slice(0, 6)}
      />
      <section className={`${panel} p-4`}>
        <h2 className="text-lg font-bold">Low-stock alerts</h2>
        <NotificationList list={notifications} empty="All stock is above its minimum level." />
      </section>
    </>
  )
}

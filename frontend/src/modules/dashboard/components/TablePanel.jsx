import { Link } from 'react-router-dom'
import Badge from '../../../shared/components/Badge'
import Table from '../../../shared/components/Table'
import { sampleData } from '../../../shared/data/sampleData'
import { panel, secondary } from '../../../shared/styles/classes'
import { formatDate, formatNumber } from '../../../shared/utils/format'

const badge = (value) => <Badge value={value} />
const warehouseName = (id) => sampleData.warehouses.find((item) => item.id === id)?.name ?? '—'

// Every column the dashboard tables can use.
const columns = {
  id: { label: 'ID' },
  title: { label: 'Title' },
  district: { label: 'District' },
  location: { label: 'Municipality / location' },
  category: { label: 'Disaster type' },
  resource: { label: 'Resource' },
  type: { label: 'Type' },
  needs: { label: 'Resource requirements' },
  population: { label: 'Affected population', render: formatNumber },
  quantity: { label: 'Quantity', render: formatNumber },
  unmet: { label: 'Unmet demand', render: formatNumber },
  warehouse: { label: 'Warehouse', render: warehouseName },
  date: { label: 'Date', render: formatDate },
  expected: { label: 'Expected delivery', render: formatDate },
  severity: { label: 'Severity', render: badge },
  urgency: { label: 'Urgency', render: badge },
  priority: { label: 'Priority', render: badge },
  status: { label: 'Status', render: badge },
}

export default function TablePanel({ title, show, rows, linkTo, linkLabel }) {
  return (
    <section className={`${panel} min-w-0 overflow-hidden`}>
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <h2 className="text-lg font-bold">{title}</h2>
        {linkTo && (
          <Link className={secondary} to={linkTo}>
            {linkLabel}
          </Link>
        )}
      </div>
      <Table columns={show.map((key) => ({ key, ...columns[key] }))} rows={rows} />
    </section>
  )
}

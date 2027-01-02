import { useCallback, useState } from 'react'
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import Badge from '../../../shared/components/Badge'
import ConfirmDialog from '../../../shared/components/ConfirmDialog'
import Table from '../../../shared/components/Table'
import Toast from '../../../shared/components/Toast'
import { disasterStatuses, disasterTypes, severities } from '../../../shared/config/options'
import { useData } from '../../../shared/data/dataContext'
import { input, panel, primary, secondary } from '../../../shared/styles/classes'
import { formatDate } from '../../../shared/utils/format'
import DisasterDetails from '../components/DisasterDetails'
import DisasterForm from '../components/DisasterForm'

const noFilters = { category: '', district: '', severity: '', status: '' }

export default function Disasters() {
  const { data, addRecord, updateRecord, deleteRecord } = useData()
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(noFilters)
  const [popup, setPopup] = useState(null) // { type: 'add' | 'view' | 'edit' | 'delete', disaster }
  const [message, setMessage] = useState('')

  const closePopup = () => setPopup(null)
  const clearMessage = useCallback(() => setMessage(''), [])

  // READ: keep the rows that match the search box and every chosen filter.
  const text = search.trim().toLowerCase()
  const rows = data.disasters.filter((row) => {
    const matchesSearch = [row.id, row.title, row.district, row.location].some((value) =>
      value.toLowerCase().includes(text),
    )
    const matchesFilters = Object.entries(filters).every(
      ([name, value]) => !value || row[name] === value,
    )
    return matchesSearch && matchesFilters
  })

  // CREATE and UPDATE
  function handleSave(values) {
    if (popup.type === 'edit') {
      updateRecord('disasters', popup.disaster.id, values)
      setMessage(`${values.title} updated.`)
    } else {
      addRecord('disasters', 'DS', values)
      setMessage(`${values.title} added.`)
    }
    closePopup()
  }

  // DELETE
  function handleDelete() {
    deleteRecord('disasters', popup.disaster.id)
    setMessage(`${popup.disaster.title} deleted.`)
    closePopup()
  }

  const filterLists = [
    ['category', 'All types', disasterTypes],
    ['district', 'All districts', [...new Set(data.disasters.map((row) => row.district))].sort()],
    ['severity', 'All severities', severities],
    ['status', 'All statuses', disasterStatuses],
  ]
  const isFiltered = text !== '' || Object.values(filters).some(Boolean)

  const badge = (value) => <Badge value={value} />
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'title', label: 'Disaster name' },
    { key: 'category', label: 'Type' },
    { key: 'district', label: 'District' },
    { key: 'location', label: 'Location' },
    { key: 'date', label: 'Date', render: formatDate },
    { key: 'severity', label: 'Severity', render: badge },
    { key: 'status', label: 'Status', render: badge },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex">
          <RowButton label={`View ${row.title}`} Icon={Eye} onClick={() => setPopup({ type: 'view', disaster: row })} />
          <RowButton label={`Edit ${row.title}`} Icon={Pencil} onClick={() => setPopup({ type: 'edit', disaster: row })} />
          <RowButton label={`Delete ${row.title}`} Icon={Trash2} danger onClick={() => setPopup({ type: 'delete', disaster: row })} />
        </div>
      ),
    },
  ]

  return (
    <>
      <section className={`${panel} min-w-0 overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <h2 className="text-lg font-bold">
            Disaster Records{' '}
            <span className="ml-1 rounded-full bg-soft px-2 py-1 text-xs text-action">{rows.length}</span>
          </h2>
          <button type="button" className={primary} onClick={() => setPopup({ type: 'add' })}>
            <Plus size={17} /> Add Disaster
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-line p-4">
          <label className="relative min-w-[180px] flex-1">
            <Search size={17} className="absolute top-3.5 left-3 text-muted" />
            <input
              className={`${input} pl-9`}
              aria-label="Search disasters"
              placeholder="Search by name, ID or place…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          {filterLists.map(([name, allLabel, choices]) => (
            <select
              key={name}
              className={`${input} w-auto! max-w-full`}
              aria-label={`Filter by ${name}`}
              value={filters[name]}
              onChange={(event) => setFilters({ ...filters, [name]: event.target.value })}
            >
              <option value="">{allLabel}</option>
              {choices.map((choice) => (
                <option key={choice}>{choice}</option>
              ))}
            </select>
          ))}
          {isFiltered && (
            <button
              type="button"
              className={secondary}
              onClick={() => {
                setSearch('')
                setFilters(noFilters)
              }}
            >
              Clear
            </button>
          )}
        </div>

        <Table
          columns={columns}
          rows={rows}
          empty={isFiltered ? 'No disasters match your search.' : 'No disasters recorded yet.'}
        />
      </section>

      {popup?.type === 'view' && (
        <DisasterDetails
          disaster={popup.disaster}
          onEdit={() => setPopup({ type: 'edit', disaster: popup.disaster })}
          onClose={closePopup}
        />
      )}
      {(popup?.type === 'add' || popup?.type === 'edit') && (
        <DisasterForm disaster={popup.disaster} onSave={handleSave} onClose={closePopup} />
      )}
      {popup?.type === 'delete' && (
        <ConfirmDialog
          title="Delete disaster?"
          message={`${popup.disaster.title} (${popup.disaster.id}) will be removed. This cannot be undone.`}
          confirmLabel="Delete Disaster"
          onConfirm={handleDelete}
          onClose={closePopup}
        />
      )}
      <Toast message={message} onClose={clearMessage} />
    </>
  )
}

function RowButton({ label, Icon, danger = false, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`grid size-10 place-items-center rounded-lg hover:bg-soft ${
        danger ? 'text-[#c93c46]' : 'text-action'
      }`}
    >
      <Icon size={17} />
    </button>
  )
}
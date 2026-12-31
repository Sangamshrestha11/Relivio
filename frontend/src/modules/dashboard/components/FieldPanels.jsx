import { Link } from 'react-router-dom'
import NotificationList from '../../../shared/components/NotificationList'
import { panel, secondary } from '../../../shared/styles/classes'
import TablePanel from './TablePanel'

// Dashboard body for the Field Officer and General User.
export default function FieldPanels({ role, summary, notifications }) {
  return (
    <>
      {role === 'field' && (
        <>
          <div className="flex flex-wrap gap-2">
            <Link className={secondary} to="/areas">
              Update Affected Area
            </Link>
            <Link className={secondary} to="/requests">
              Create Resource Request
            </Link>
            <Link className={secondary} to="/deliveries">
              Confirm Resource Receipt
            </Link>
          </div>
          <TablePanel
            title="Assigned affected areas"
            show={['district', 'location', 'category', 'population', 'severity', 'needs']}
            rows={summary.areas}
          />
          <TablePanel
            title="Assigned deliveries"
            show={['id', 'district', 'resource', 'expected', 'status']}
            rows={summary.deliveries}
          />
        </>
      )}
      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <TablePanel
          title="Recent request history"
          linkTo="/requests"
          linkLabel="View Requests"
          show={['title', 'resource', 'quantity', 'status']}
          rows={summary.requests.slice(0, 5)}
        />
        <section className={`${panel} p-4`}>
          <h2 className="text-lg font-bold">Notifications</h2>
          <NotificationList list={notifications} />
        </section>
      </div>
    </>
  )
}

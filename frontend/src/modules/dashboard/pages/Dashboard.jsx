import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { roles } from '../../../shared/config/roles'
import { sampleData } from '../../../shared/data/sampleData'
import { getNotifications } from '../../../shared/data/selectors'
import { dateFromToday, formatDate } from '../../../shared/utils/format'
import { useAuth } from '../../auth/authContext'
import FieldPanels from '../components/FieldPanels'
import OperationsPanels from '../components/OperationsPanels'
import StatCard from '../components/StatCard'
import WarehousePanels from '../components/WarehousePanels'
import { getStats, getSummary, quickActions } from '../dashboardData'

export default function Dashboard() {
  const { user } = useAuth()
  const { role } = user
  const summary = getSummary(sampleData, user)
  const stats = getStats(sampleData, user, summary)
  const notifications = getNotifications(sampleData, user)
  const [actionPath, actionLabel] = quickActions[role]

  return (
    <div className="grid gap-5">
      <section className="relative isolate flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-xl bg-[#172b4d] p-5 text-white sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-8 -z-10 size-72 rounded-full border-[36px] border-[#264469]"
        />
        <div>
          <p className="mb-1 text-xs font-bold tracking-[.14em] text-[#bad4fa]">
            {roles[role].toUpperCase()}
          </p>
          <h2 className="text-[26px] font-extrabold tracking-tight">
            Welcome, {user.name.split(' ')[0]}
          </h2>
          <p className="mt-1 text-[#d2e1f5]">
            {role === 'user'
              ? 'Follow your relief requests and check for status updates.'
              : `Relief operations snapshot · ${formatDate(dateFromToday())}`}
          </p>
        </div>
        <Link
          to={actionPath}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 py-2 font-bold text-[#2254a5] hover:bg-[#eaf1fc]"
        >
          {actionLabel} <ArrowRight size={17} />
        </Link>
      </section>

      <div
        className={`grid grid-cols-2 gap-3 sm:grid-cols-3 ${
          role === 'user' ? 'xl:grid-cols-4' : '2xl:grid-cols-6'
        }`}
      >
        {stats.map(([label, value, Icon], index) => (
          <StatCard key={label} label={label} value={value} Icon={Icon} index={index} />
        ))}
      </div>

      {['admin', 'operations'].includes(role) && (
        <OperationsPanels
          role={role}
          data={sampleData}
          summary={summary}
          notifications={notifications}
        />
      )}
      {role === 'warehouse' && <WarehousePanels data={sampleData} notifications={notifications} />}
      {['field', 'user'].includes(role) && (
        <FieldPanels role={role} summary={summary} notifications={notifications} />
      )}
    </div>
  )
}

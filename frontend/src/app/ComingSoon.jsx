import { Construction } from 'lucide-react'
import { Link } from 'react-router-dom'
import { panel, secondary } from '../shared/styles/classes'

export default function ComingSoon() {
  return (
    <section className={`${panel} grid justify-items-center gap-3 px-6 py-16 text-center`}>
      <span className="grid size-12 place-items-center rounded-xl bg-soft text-action">
        <Construction size={22} />
      </span>
      <h2 className="text-lg font-bold">This module is not built yet</h2>
      <p className="max-w-md text-muted">It is planned for a later development sprint.</p>
      <Link to="/dashboard" className={secondary}>
        Back to dashboard
      </Link>
    </section>
  )
}

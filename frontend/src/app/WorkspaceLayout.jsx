import { useState } from 'react'
import { Bell, ChevronDown, ChevronRight, LogOut, Menu, Search, ShieldCheck } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../modules/auth/authContext'
import Field from '../shared/components/Field'
import Logo from '../shared/components/Logo'
import Modal from '../shared/components/Modal'
import NotificationList from '../shared/components/NotificationList'
import ThemeButton from '../shared/components/ThemeButton'
import { roles } from '../shared/config/roles'
import { useData } from '../shared/data/dataContext'
import { getNotifications } from '../shared/data/selectors'
import { iconButton, input, panel } from '../shared/styles/classes'
import { navigation } from './navigation'

const initials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

function SidebarMenu({ links, onNavigate }) {
  return (
    <>
      <div className="px-5 pt-6 pb-7">
        <Link to="/dashboard" onClick={onNavigate} aria-label="Relivio dashboard">
          <Logo />
        </Link>
      </div>
      <nav aria-label="Main navigation" className="grid gap-1 px-3 pb-4">
        <p className="px-3 pb-2 text-xs font-bold tracking-[.16em] text-[#bccee7]">WORKSPACE</p>
        {links.map(({ slug, label, Icon }) => (
          <NavLink
            key={slug}
            to={`/${slug}`}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 font-medium ${
                isActive ? 'bg-[#2864c5] text-white' : 'text-[#d4e1f4] hover:bg-[#263e61]'
              }`
            }
          >
            <Icon className="shrink-0" size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto px-5 py-5 text-[#c1d3eb]">
        <div className="flex items-center gap-2 border-t border-[#3b5271] pt-4">
          <ShieldCheck size={17} /> Prototype workspace
        </div>
      </div>
    </>
  )
}

function AccountMenu({ user, onLogout }) {
  return (
    <details className="relative ml-1">
      <summary
        className="flex min-h-11 list-none items-center gap-2 rounded-lg px-1.5 py-1"
        aria-label="Account menu"
      >
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-soft font-bold text-action"
        >
          {initials(user.name)}
        </span>
        <span className="hidden text-left xl:block">
          <strong className="block">{user.name}</strong>
          <span className="text-sm text-muted">{roles[user.role]}</span>
        </span>
        <ChevronDown size={15} className="text-muted" />
      </summary>
      <div className={`${panel} absolute top-full right-0 z-30 mt-2 w-60 p-2`}>
        <div className="mb-1 border-b border-line px-2 py-2">
          <p className="font-bold">{user.name}</p>
          <p className="text-muted">{roles[user.role]}</p>
        </div>
        <button
          type="button"
          className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left hover:bg-soft"
          onClick={onLogout}
        >
          <LogOut size={17} /> Log out
        </button>
      </div>
    </details>
  )
}

export default function WorkspaceLayout() {
  const { user, logout } = useAuth()
  const { data } = useData()
  const { pathname } = useLocation()
  const [overlay, setOverlay] = useState('') // '', 'menu', 'search' or 'notifications'
  const [search, setSearch] = useState('')

  const links = navigation.filter((item) => item.roles.includes(user.role))
  const current = links.find((item) => item.slug === pathname.split('/')[1]) ?? links[0]
  const notifications = getNotifications(data, user)
  const results = links.filter((item) =>
    item.label.toLowerCase().includes(search.trim().toLowerCase()),
  )
  const close = () => setOverlay('')

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col overflow-auto bg-[#172b4d] lg:flex">
        <SidebarMenu links={links} />
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-2 border-b border-line bg-surface px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              aria-label="Open navigation"
              className={`${iconButton} lg:hidden`}
              onClick={() => setOverlay('menu')}
            >
              <Menu size={20} />
            </button>
            <div className="hidden items-center gap-1 text-muted sm:flex">
              <Link className="inline-flex min-h-11 items-center hover:text-action" to="/dashboard">
                Workspace
              </Link>
              <ChevronRight size={14} />
              <span className="font-semibold text-ink">{current.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Search workspace"
              className={`${iconButton} sm:flex sm:w-auto sm:gap-2 sm:px-3`}
              onClick={() => {
                setSearch('')
                setOverlay('search')
              }}
            >
              <Search size={17} />
              <span className="hidden sm:inline">Search</span>
            </button>
            <button
              type="button"
              aria-label="Notifications"
              className={`${iconButton} relative`}
              onClick={() => setOverlay('notifications')}
            >
              <Bell size={18} />
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2 size-2 rounded-full bg-[#d94b4b]" />
              )}
            </button>
            <ThemeButton />
            <AccountMenu user={user} onLogout={logout} />
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-7 lg:py-8">
          <div className="mb-5">
            <p className="mb-1 text-xs font-bold tracking-[.14em] text-action">
              {current.slug === 'dashboard' ? 'OPERATIONS WORKSPACE' : 'RELIVIO WORKSPACE'}
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight">{current.label}</h1>
            <p className="mt-1 text-muted">{current.description}</p>
          </div>
          <Outlet />
        </main>
      </div>

      {overlay === 'menu' && (
        <Modal title="Navigation" onClose={close}>
          <div className="flex flex-col rounded-xl bg-[#172b4d]">
            <SidebarMenu links={links} onNavigate={close} />
          </div>
        </Modal>
      )}

      {overlay === 'search' && (
        <Modal title="Search workspace" onClose={close}>
          <Field label="Search pages">
            <input
              autoFocus
              className={input}
              placeholder="Try Resource Requests"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </Field>
          <ul className="mt-3 max-h-75 overflow-auto">
            {results.map(({ slug, label }) => (
              <li key={slug}>
                <Link
                  className="flex min-h-11 items-center justify-between gap-2 border-b border-line px-2 text-action hover:bg-soft"
                  to={`/${slug}`}
                  onClick={close}
                >
                  {label}
                  <ChevronRight size={17} />
                </Link>
              </li>
            ))}
          </ul>
          {!results.length && <p className="mt-3 text-muted">No matching pages.</p>}
        </Modal>
      )}

      {overlay === 'notifications' && (
        <Modal title="Notifications" onClose={close}>
          <NotificationList list={notifications} empty="No notifications yet." />
        </Modal>
      )}
    </div>
  )
}
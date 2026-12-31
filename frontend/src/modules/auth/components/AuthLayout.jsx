import { MapPin, Mountain, ShieldCheck } from 'lucide-react'
import Logo from '../../../shared/components/Logo'
import NepalMap from '../../../shared/components/NepalMap'
import ThemeButton from '../../../shared/components/ThemeButton'

const legend = [
  ['Critical', '#ff727c'],
  ['High', '#ffba64'],
  ['Moderate', '#61a5ff'],
]

// Shared two-column shell for login, register, forgot password and reset password.
export default function AuthLayout({ eyebrow = 'RELIVIO ACCOUNT', title, subtitle, children }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.04fr_1fr]">
      <aside className="relative flex flex-col overflow-hidden bg-[#142744] px-6 py-8 text-white sm:px-12 lg:min-h-dvh lg:px-[clamp(36px,5.2vw,86px)] lg:py-11">
        <Logo />
        <div className="relative my-10 lg:my-auto lg:py-9">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#46628c] bg-[#1c3558] px-3 py-1.5 text-xs font-semibold tracking-[.11em] text-[#d1e3fd]">
            <Mountain size={14} /> NEPAL RELIEF OPERATIONS
          </div>
          <h1 className="text-[clamp(36px,4.15vw,66px)] leading-[1.08] font-extrabold tracking-[-.058em]">
            Stronger response.
            <br />
            <span className="text-[#89b8ff]">Greater impact.</span>
          </h1>
          <p className="mt-5 max-w-[460px] text-base leading-7 text-[#cfddf0]">
            Coordinate disaster response, allocate critical supplies, and track relief deliveries
            across Nepal in one workspace.
          </p>
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[#365477] bg-[#162d50] sm:block">
            <div className="flex items-center justify-between gap-3 px-4 pt-4">
              <span className="flex items-center gap-2 font-semibold">
                <MapPin size={17} className="text-[#8cbbff]" /> Disaster situation map
              </span>
              <span className="rounded-full border border-[#4a6a93] px-2.5 py-1 text-xs font-medium text-[#cce0fc]">
                Illustrative data
              </span>
            </div>
            <NepalMap dark id="auth-map" />
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#365477] px-4 py-3 text-sm text-[#d6e4f8]">
              {legend.map(([label, color]) => (
                <span key={label} className="flex items-center gap-2">
                  <i className="size-2 rounded-full" style={{ background: color }} />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-[#365477] pt-5 text-sm text-[#c6d6ed]">
          <ShieldCheck size={18} className="text-[#89b8ff]" /> Humanitarian coordination platform
          <span className="ml-auto hidden text-xs tracking-widest sm:inline">NEPAL</span>
        </div>
      </aside>

      <section className="relative flex min-w-0 items-center justify-center bg-canvas px-5 pt-20 pb-8 sm:px-10 lg:pt-12">
        <div className="absolute top-5 right-5 sm:right-8">
          <ThemeButton />
        </div>
        <div className="w-full max-w-[430px]">
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[.16em] text-action">
              <span className="h-px w-5 bg-current" /> {eyebrow}
            </div>
            <h2 className="text-[36px] leading-tight font-extrabold tracking-[-.05em] text-ink">
              {title}
            </h2>
            <p className="mt-2 text-base text-muted">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </main>
  )
}

import { Activity } from 'lucide-react'

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-11 place-items-center rounded-xl bg-[#2864c5] text-white">
        <Activity size={25} strokeWidth={2.5} />
      </span>
      <span>
        <span className="block text-[24px] leading-none font-extrabold tracking-[.07em] text-white">
          RELIVIO
        </span>
        <span className="mt-1 block text-xs font-medium tracking-[.12em] text-[#b9cbe5]">
          RESPONSE SYSTEM
        </span>
      </span>
    </div>
  )
}

import { Signal, Wifi, BatteryFull } from 'lucide-react'
import type { ReactNode } from 'react'

function StatusBar() {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 h-12 px-7 flex items-center justify-between text-ios-label pointer-events-none select-none">
      <span className="text-[15px] font-semibold tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={16} strokeWidth={2.5} />
        <Wifi size={16} strokeWidth={2.5} />
        <BatteryFull size={22} strokeWidth={1.8} />
      </div>
    </div>
  )
}

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full w-full flex flex-col items-center justify-center py-8 px-4 gap-5">
      <div
        className="relative shrink-0"
        style={{ width: 390, height: 844 }}
      >
        {/* Bezel */}
        <div className="absolute -inset-[12px] rounded-[60px] bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]" />
        <div className="absolute -inset-[12px] rounded-[60px] ring-1 ring-white/10" />

        {/* Screen */}
        <div className="relative w-full h-full rounded-[48px] overflow-hidden bg-ios-bg">
          <StatusBar />
          {/* Dynamic Island */}
          <div className="absolute top-[11px] left-1/2 -translate-x-1/2 z-50 w-[112px] h-[33px] bg-black rounded-full" />
          {children}
        </div>
      </div>

      <p className="text-white/40 text-xs text-center max-w-[360px] leading-relaxed">
        Hoost — interactive demo · sample Apple&nbsp;Health data · not medical
        advice
      </p>
    </div>
  )
}

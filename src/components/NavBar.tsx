import { ChevronLeft } from 'lucide-react'
import { useApp } from '../lib/store'

export default function NavBar({
  title,
  backLabel = 'Back',
}: {
  title?: string
  backLabel?: string
}) {
  const { pop } = useApp()
  return (
    <div className="absolute top-0 left-0 right-0 z-40 h-[92px] bg-white/80 backdrop-blur-xl border-b border-ios-sep/70 flex items-end">
      <div className="relative w-full h-11 flex items-center justify-center px-3">
        <button
          onClick={pop}
          className="absolute left-1 flex items-center text-ios-blue active:opacity-50 transition-opacity"
        >
          <ChevronLeft size={28} strokeWidth={2.4} />
          <span className="text-[17px] -ml-1">{backLabel}</span>
        </button>
        {title && (
          <span className="text-[17px] font-semibold text-ios-label truncate max-w-[60%]">
            {title}
          </span>
        )}
      </div>
    </div>
  )
}

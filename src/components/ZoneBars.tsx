import { motion } from 'framer-motion'
import type { Zone } from '../lib/mock'

export default function ZoneBars({ zones }: { zones: Zone[] }) {
  const maxMin = Math.max(...zones.map((z) => z.minutes), 1)
  return (
    <div className="flex flex-col gap-2.5">
      {zones.map((z, i) => (
        <div key={z.label} className="flex items-center gap-3">
          <span className="w-6 text-[13px] font-semibold text-ios-gray tabular-nums">
            {z.label}
          </span>
          <div className="flex-1 h-[18px] rounded-full bg-ios-bg overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: z.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(z.minutes / maxMin) * 100}%` }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: 'easeOut' }}
            />
          </div>
          <span className="w-12 text-right text-[13px] text-ios-label tabular-nums">
            {z.minutes} min
          </span>
        </div>
      ))}
    </div>
  )
}

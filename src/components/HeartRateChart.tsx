import { motion } from 'framer-motion'

// Lightweight hand-rolled SVG line chart so we control the iOS look exactly.
export default function HeartRateChart({
  series,
  avg,
  max,
}: {
  series: number[]
  avg: number
  max: number
}) {
  const W = 320
  const H = 132
  const pad = 8
  const lo = Math.min(...series) - 6
  const hi = Math.max(...series) + 6
  const span = hi - lo || 1

  const x = (i: number) => pad + (i / (series.length - 1)) * (W - pad * 2)
  const y = (v: number) => pad + (1 - (v - lo) / span) * (H - pad * 2)

  const line = series.map((v, i) => `${x(i)},${y(v)}`).join(' ')
  const area = `${pad},${H - pad} ${line} ${W - pad},${H - pad}`

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      preserveAspectRatio="none"
      style={{ height: 132 }}
    >
      <defs>
        <linearGradient id="hr-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FF3B30" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* avg reference line */}
      <line
        x1={pad}
        x2={W - pad}
        y1={y(avg)}
        y2={y(avg)}
        stroke="#C7C7CC"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      <polygon points={area} fill="url(#hr-fill)" />
      <motion.polyline
        points={line}
        fill="none"
        stroke="#FF3B30"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
      />
    </svg>
  )
}

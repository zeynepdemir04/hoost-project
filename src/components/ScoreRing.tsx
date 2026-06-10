import { motion } from 'framer-motion'

export default function ScoreRing({
  value,
  size = 72,
  stroke = 7,
  color = '#0FB890',
  delay = 0,
}: {
  value: number
  size?: number
  stroke?: number
  color?: string
  delay?: number
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c * (1 - value / 100)

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#EBEBF0"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, delay, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="font-semibold tabular-nums"
          style={{ fontSize: size * 0.28, color: '#1C1C1E' }}
        >
          {value}
        </span>
      </div>
    </div>
  )
}

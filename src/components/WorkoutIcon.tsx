import { Bike, Dumbbell, Footprints, Waves } from 'lucide-react'
import type { Workout } from '../lib/mock'

const MAP: Record<
  Workout['icon'],
  { Icon: typeof Bike; tint: string; bg: string }
> = {
  run: { Icon: Footprints, tint: '#0FB890', bg: '#E6F8F1' },
  walk: { Icon: Footprints, tint: '#34C759', bg: '#E7F9EC' },
  strength: { Icon: Dumbbell, tint: '#FF9500', bg: '#FFF3E0' },
  cycle: { Icon: Bike, tint: '#007AFF', bg: '#E6F0FF' },
  swim: { Icon: Waves, tint: '#00A6C0', bg: '#E2F6FA' },
}

export default function WorkoutIcon({
  type,
  size = 44,
}: {
  type: Workout['icon']
  size?: number
}) {
  const { Icon, tint, bg } = MAP[type]
  return (
    <div
      className="flex items-center justify-center rounded-[14px] shrink-0"
      style={{ width: size, height: size, background: bg }}
    >
      <Icon size={size * 0.5} strokeWidth={2.2} color={tint} />
    </div>
  )
}

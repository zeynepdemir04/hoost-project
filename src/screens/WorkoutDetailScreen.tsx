import { Sparkles } from 'lucide-react'
import HeartRateChart from '../components/HeartRateChart'
import NavBar from '../components/NavBar'
import WorkoutIcon from '../components/WorkoutIcon'
import ZoneBars from '../components/ZoneBars'
import { getWorkout } from '../lib/mock'
import { useApp } from '../lib/store'

function Metric({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline gap-1">
        <span className="text-[24px] font-bold text-ios-label tabular-nums leading-none">
          {value}
        </span>
        <span className="text-[13px] text-ios-gray font-medium">{unit}</span>
      </div>
      <span className="text-[12.5px] text-ios-gray mt-0.5">{label}</span>
    </div>
  )
}

export default function WorkoutDetailScreen({ workoutId }: { workoutId: string }) {
  const { push } = useApp()
  const w = getWorkout(workoutId)
  const zoneTotal = w.zones.reduce((s, z) => s + z.minutes, 0)

  return (
    <div className="absolute inset-0 flex flex-col bg-ios-bg">
      <NavBar title="Workout" />

      <div className="flex-1 overflow-y-auto no-scrollbar pt-[100px] pb-[110px] px-5">
        {/* Header */}
        <div className="flex items-center gap-3.5">
          <WorkoutIcon type={w.icon} size={56} />
          <div>
            <h1 className="text-[24px] font-bold text-ios-label leading-tight">
              {w.type}
            </h1>
            <p className="text-[14px] text-ios-gray">{w.when}</p>
          </div>
        </div>

        {/* Summary metrics */}
        <div className="bg-white rounded-2xl shadow-card p-4 mt-4 grid grid-cols-2 gap-y-4 gap-x-3">
          <Metric value={`${w.durationMin}`} unit="min" label="Duration" />
          <Metric value={`${w.calories}`} unit="kcal" label="Active energy" />
          <Metric value={`${w.avgHr}`} unit="bpm" label="Avg heart rate" />
          <Metric value={`${w.maxHr}`} unit="bpm" label="Max heart rate" />
          {w.distanceKm !== undefined && (
            <Metric value={`${w.distanceKm}`} unit="km" label="Distance" />
          )}
        </div>

        {/* Heart rate */}
        <div className="bg-white rounded-2xl shadow-card p-4 mt-4">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-[16px] font-semibold text-ios-label">
              Heart rate
            </h2>
            <span className="text-[12.5px] text-ios-gray">
              avg {w.avgHr} · max {w.maxHr} bpm
            </span>
          </div>
          <HeartRateChart series={w.hrSeries} avg={w.avgHr} max={w.maxHr} />
        </div>

        {/* Zones */}
        <div className="bg-white rounded-2xl shadow-card p-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-semibold text-ios-label">
              Heart rate zones
            </h2>
            <span className="text-[12.5px] text-ios-gray">{zoneTotal} min</span>
          </div>
          <ZoneBars zones={w.zones} />
        </div>
      </div>

      {/* Analyze CTA */}
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-9 pt-3 bg-gradient-to-t from-ios-bg via-ios-bg to-transparent">
        <button
          onClick={() => push({ name: 'analysis', workoutId: w.id })}
          className="w-full h-[52px] rounded-2xl bg-brand text-white text-[17px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-brand/25"
        >
          <Sparkles size={20} strokeWidth={2.4} />
          Analyze my workout
        </button>
      </div>
    </div>
  )
}

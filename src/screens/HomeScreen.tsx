import { motion } from 'framer-motion'
import { Bell, ChevronRight, Clock, Flame, HeartPulse } from 'lucide-react'
import WorkoutIcon from '../components/WorkoutIcon'
import { weekly, workouts, latestWorkout } from '../lib/mock'
import { useApp } from '../lib/store'

function WeeklyBar() {
  const max = Math.max(...weekly.perDay, 1)
  return (
    <div className="flex items-end justify-between gap-1.5 h-[56px] mt-1">
      {weekly.perDay.map((m, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
          <div className="w-full h-full flex items-end">
            <motion.div
              className="w-full rounded-md"
              style={{ background: m > 0 ? '#0FB890' : '#E5E5EA' }}
              initial={{ height: 0 }}
              animate={{ height: `${Math.max((m / max) * 100, 6)}%` }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            />
          </div>
          <span className="text-[10px] text-ios-gray2 font-medium">
            {weekly.dayLabels[i]}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function HomeScreen() {
  const { push, userName } = useApp()
  const rest = workouts.filter((w) => w.id !== latestWorkout.id)

  return (
    <div className="absolute inset-0 overflow-y-auto no-scrollbar pt-14 pb-[100px]">
      <div className="px-5">
        <p className="text-[15px] text-ios-gray font-medium">Good morning</p>
        <h1 className="text-[34px] font-bold text-ios-label tracking-tight leading-tight">
          {userName}
        </h1>
      </div>

      {/* New-workout notification banner */}
      <button
        id="tour-banner"
        onClick={() => push({ name: 'workout', workoutId: latestWorkout.id })}
        className="mx-5 mt-4 w-[calc(100%-40px)] text-left rounded-2xl overflow-hidden bg-gradient-to-br from-brand to-brand-dark shadow-card active:scale-[0.99] transition-transform"
      >
        <div className="p-4">
          <div className="flex items-center gap-2 text-white/90">
            <Bell size={15} strokeWidth={2.5} fill="white" />
            <span className="text-[13px] font-semibold">
              New workout ready to review
            </span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="w-11 h-11 rounded-[13px] bg-white/20 flex items-center justify-center">
              <WorkoutIcon type={latestWorkout.icon} size={44} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-[17px] font-semibold leading-tight">
                {latestWorkout.type}
              </div>
              <div className="text-white/80 text-[13px]">
                {latestWorkout.when} · {latestWorkout.durationMin} min
              </div>
            </div>
            <ChevronRight size={20} className="text-white/80" />
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5">
            <span className="text-white text-[13px] font-semibold">
              Tap to analyze
            </span>
          </div>
        </div>
      </button>

      {/* Weekly snapshot */}
      <div className="px-5 mt-6">
        <h2 className="text-[20px] font-bold text-ios-label mb-2">This week</h2>
        <div id="tour-week" className="bg-white rounded-2xl shadow-card p-4">
          <div className="grid grid-cols-3 gap-2">
            <Stat
              Icon={Clock}
              tint="#0FB890"
              value={`${weekly.totalMinutes}`}
              unit="min"
            />
            <Stat
              Icon={Flame}
              tint="#FF9500"
              value={`${weekly.totalCalories}`}
              unit="kcal"
            />
            <Stat
              Icon={HeartPulse}
              tint="#FF3B30"
              value={`${weekly.avgHr}`}
              unit="avg bpm"
            />
          </div>
          <WeeklyBar />
          <p className="text-[12.5px] text-ios-gray mt-3">
            {weekly.workoutCount} workouts ·{' '}
            <span className="text-brand-dark font-semibold">
              {weekly.vsLastWeekWorkouts >= 0 ? '+' : ''}
              {weekly.vsLastWeekWorkouts} vs last week
            </span>
          </p>
        </div>
      </div>

      {/* Recent workouts */}
      <div className="px-5 mt-6">
        <h2 className="text-[20px] font-bold text-ios-label mb-2">Recent</h2>
        <div className="bg-white rounded-2xl shadow-card divide-y divide-ios-sep">
          {rest.map((w) => (
            <button
              key={w.id}
              onClick={() => push({ name: 'workout', workoutId: w.id })}
              className="w-full flex items-center gap-3 p-3.5 active:bg-ios-bg/70 transition-colors text-left"
            >
              <WorkoutIcon type={w.icon} size={44} />
              <div className="flex-1 min-w-0">
                <div className="text-[16px] font-semibold text-ios-label leading-tight">
                  {w.type}
                </div>
                <div className="text-[13px] text-ios-gray">
                  {w.when} · {w.durationMin} min · {w.calories} kcal
                </div>
              </div>
              <ChevronRight size={18} className="text-ios-gray2 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Stat({
  Icon,
  tint,
  value,
  unit,
}: {
  Icon: typeof Clock
  tint: string
  value: string
  unit: string
}) {
  return (
    <div className="flex flex-col items-center gap-1 py-1">
      <Icon size={18} color={tint} strokeWidth={2.4} />
      <span className="text-[19px] font-bold text-ios-label tabular-nums leading-none">
        {value}
      </span>
      <span className="text-[11px] text-ios-gray">{unit}</span>
    </div>
  )
}

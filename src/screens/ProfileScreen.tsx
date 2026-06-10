import { useState } from 'react'
import {
  Activity,
  ChevronRight,
  Heart,
  Lock,
  ShieldCheck,
  Target,
  Trash2,
  Unplug,
} from 'lucide-react'
import { profile, type Goal } from '../lib/mock'
import { useApp } from '../lib/store'

const GOALS: Goal[] = ['General fitness', 'Endurance', 'Fat loss', 'Consistency']

function Row({
  Icon,
  tint,
  title,
  value,
  onClick,
  danger,
}: {
  Icon: typeof Heart
  tint: string
  title: string
  value?: string
  onClick?: () => void
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 active:bg-ios-bg/70 transition-colors text-left"
    >
      <div
        className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
        style={{ background: danger ? '#FF3B3015' : `${tint}1A` }}
      >
        <Icon size={17} color={danger ? '#FF3B30' : tint} strokeWidth={2.4} />
      </div>
      <span
        className={`flex-1 text-[16px] ${danger ? 'text-ios-red font-medium' : 'text-ios-label'}`}
      >
        {title}
      </span>
      {value && <span className="text-[15px] text-ios-gray">{value}</span>}
      {onClick && !danger && (
        <ChevronRight size={17} className="text-ios-gray2" />
      )}
    </button>
  )
}

export default function ProfileScreen() {
  const { disconnect, userName } = useApp()
  const [goal, setGoal] = useState<Goal>(profile.goal)
  const [goalOpen, setGoalOpen] = useState(false)

  return (
    <div className="absolute inset-0 overflow-y-auto no-scrollbar pt-14 pb-[100px]">
      <div className="px-5">
        <h1 className="text-[34px] font-bold text-ios-label tracking-tight leading-tight">
          Profile
        </h1>
      </div>

      {/* User card */}
      <div className="px-5 mt-3">
        <div className="bg-white rounded-2xl shadow-card p-4 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
            <span className="text-[24px] font-bold text-white">
              {userName[0]}
            </span>
          </div>
          <div>
            <div className="text-[19px] font-bold text-ios-label leading-tight">
              {userName}
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-ios-green" />
              <span className="text-[13px] text-ios-gray">
                Apple Health connected
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Goal */}
      <Section title="Your goal">
        <Row
          Icon={Target}
          tint="#0FB890"
          title="Training goal"
          value={goal}
          onClick={() => setGoalOpen((o) => !o)}
        />
        {goalOpen && (
          <div className="px-4 pb-3 pt-1 flex flex-wrap gap-2 border-t border-ios-sep">
            {GOALS.map((g) => (
              <button
                key={g}
                onClick={() => {
                  setGoal(g)
                  profile.goal = g
                  setGoalOpen(false)
                }}
                className={`text-[14px] rounded-full px-3.5 py-1.5 transition-colors ${
                  g === goal
                    ? 'bg-brand text-white font-semibold'
                    : 'bg-ios-bg text-ios-label'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        )}
      </Section>

      {/* Connected data */}
      <Section title="Apple Health" footer="Hoost only requests data that improves your insights.">
        <Row Icon={Activity} tint="#0FB890" title="Workouts" value="Read" />
        <Sep />
        <Row Icon={Heart} tint="#FF3B30" title="Heart rate" value="Read" />
        <Sep />
        <Row Icon={Activity} tint="#FF9500" title="Active energy & steps" value="Read" />
      </Section>

      {/* Privacy */}
      <Section title="Privacy & safety">
        <div className="px-4 py-3.5 flex gap-3">
          <ShieldCheck size={18} color="#0FB890" strokeWidth={2.3} className="mt-0.5 shrink-0" />
          <p className="text-[13.5px] text-ios-gray leading-snug">
            Hoost is a wellness and fitness assistant — not a medical device. It
            doesn't diagnose conditions or replace professional advice.
          </p>
        </div>
        <Sep />
        <div className="px-4 py-3.5 flex gap-3">
          <Lock size={18} color="#0FB890" strokeWidth={2.3} className="mt-0.5 shrink-0" />
          <p className="text-[13.5px] text-ios-gray leading-snug">
            Your health data is private by default and is never sold or shared.
          </p>
        </div>
      </Section>

      {/* Controls */}
      <Section title="">
        <Row
          Icon={Unplug}
          tint="#FF9500"
          title="Disconnect Apple Health"
          onClick={disconnect}
        />
        <Sep />
        <Row
          Icon={Trash2}
          tint="#FF3B30"
          title="Delete my data"
          danger
          onClick={disconnect}
        />
      </Section>

      <p className="text-center text-[12px] text-ios-gray2 mt-4">
        Hoost · demo build 0.1
      </p>
    </div>
  )
}

function Section({
  title,
  footer,
  children,
}: {
  title: string
  footer?: string
  children: React.ReactNode
}) {
  return (
    <div className="px-5 mt-6">
      {title && (
        <h2 className="text-[13px] font-semibold text-ios-gray uppercase tracking-wide px-1 mb-2">
          {title}
        </h2>
      )}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        {children}
      </div>
      {footer && (
        <p className="text-[12px] text-ios-gray2 px-1 mt-2 leading-snug">
          {footer}
        </p>
      )}
    </div>
  )
}

function Sep() {
  return <div className="h-px bg-ios-sep ml-12" />
}

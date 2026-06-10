import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  Heart,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import { useApp } from '../lib/store'
import type { Goal } from '../lib/mock'

const GOALS: Goal[] = ['General fitness', 'Endurance', 'Fat loss', 'Consistency']

const SLIDES = [
  {
    Icon: Activity,
    title: 'Welcome to Hoost',
    body: 'Health insights that boost your routine. Hoost reads your Apple Health workouts and turns them into clear, simple insights.',
  },
  {
    Icon: Sparkles,
    title: 'Analyze any workout',
    body: "Tap a workout, then “Analyze” — Hoost scores it across 5 simple categories and explains what it means in plain language.",
  },
  {
    Icon: MessageCircle,
    title: 'Chat with Hoost',
    body: 'Ask follow-up questions like “Should I rest tomorrow?”. The AI answers using your own data — wellness guidance, never medical advice.',
  },
]

const FORM_STEP = SLIDES.length // index of the name/goal step
const TOTAL = SLIDES.length + 1

export default function OnboardingScreen() {
  const { connect } = useApp()
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [name, setName] = useState('')
  const [goal, setGoal] = useState<Goal>('General fitness')

  const onForm = step === FORM_STEP
  const canStart = name.trim().length > 0

  const go = (next: number) => {
    setDir(next > step ? 1 : -1)
    setStep(next)
  }
  const start = () => canStart && connect(name, goal)

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 48 : -48, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -48 : 48, opacity: 0 }),
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      {/* Top bar: back + skip */}
      <div className="shrink-0 h-12 mt-9 px-5 flex items-center justify-between">
        {step > 0 ? (
          <button
            onClick={() => go(step - 1)}
            className="flex items-center text-ios-blue active:opacity-50 -ml-1.5"
          >
            <ChevronLeft size={26} strokeWidth={2.4} />
          </button>
        ) : (
          <span className="w-6" />
        )}
        {!onForm && (
          <button
            onClick={() => go(FORM_STEP)}
            className="text-[15px] text-ios-gray font-medium active:opacity-50"
          >
            Skip
          </button>
        )}
      </div>

      {/* Sliding content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence custom={dir} mode="wait">
          <motion.div
            key={step}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute inset-0 overflow-y-auto no-scrollbar px-7 pt-6 pb-4"
          >
            {onForm ? (
              <FormStep
                name={name}
                setName={setName}
                goal={goal}
                setGoal={setGoal}
                onEnter={start}
              />
            ) : (
              <Slide {...SLIDES[step]} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer: dots + primary button */}
      <div className="shrink-0 px-7 pb-9 pt-2">
        <div className="flex justify-center gap-1.5 mb-5">
          {Array.from({ length: TOTAL }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === step ? 20 : 6,
                background: i === step ? '#0FB890' : '#D1D1D6',
              }}
            />
          ))}
        </div>
        <button
          onClick={onForm ? start : () => go(step + 1)}
          disabled={onForm && !canStart}
          className="w-full h-[52px] rounded-2xl bg-brand text-white text-[17px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all disabled:opacity-30 shadow-lg shadow-brand/25"
        >
          {onForm ? 'Get started' : 'Continue'}
          <ArrowRight size={20} strokeWidth={2.6} />
        </button>
        <p className="text-center text-[12px] text-ios-gray2 mt-3">
          Demo uses sample Apple Health data · not medical advice
        </p>
      </div>
    </div>
  )
}

function Slide({
  Icon,
  title,
  body,
}: {
  Icon: typeof Activity
  title: string
  body: string
}) {
  return (
    <div className="flex flex-col items-center text-center pt-10">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-[88px] h-[88px] rounded-[26px] bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-xl shadow-brand/30 mb-8"
      >
        <Icon size={46} color="white" strokeWidth={2.4} />
      </motion.div>
      <h1 className="text-[28px] font-bold text-ios-label leading-tight tracking-tight">
        {title}
      </h1>
      <p className="text-[17px] text-ios-gray mt-3 leading-relaxed max-w-[300px]">
        {body}
      </p>
    </div>
  )
}

function FormStep({
  name,
  setName,
  goal,
  setGoal,
  onEnter,
}: {
  name: string
  setName: (v: string) => void
  goal: Goal
  setGoal: (g: Goal) => void
  onEnter: () => void
}) {
  return (
    <div className="pt-4">
      <div className="w-[64px] h-[64px] rounded-[20px] bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-lg shadow-brand/30 mb-6">
        <Heart size={34} color="white" strokeWidth={2.4} fill="white" />
      </div>
      <h1 className="text-[28px] font-bold text-ios-label leading-tight tracking-tight">
        Let's personalize Hoost
      </h1>
      <p className="text-[16px] text-ios-gray mt-2 leading-snug">
        Just two quick things so your insights feel like yours.
      </p>

      <label className="block text-[13px] font-semibold text-ios-gray uppercase tracking-wide mt-7 mb-2">
        What should we call you?
      </label>
      <input
        value={name}
        autoFocus
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onEnter()}
        placeholder="Your name"
        className="w-full h-[52px] rounded-2xl bg-ios-bg px-4 text-[17px] text-ios-label placeholder:text-ios-gray2 outline-none focus:ring-2 focus:ring-brand/40 transition-shadow"
      />

      <label className="block text-[13px] font-semibold text-ios-gray uppercase tracking-wide mt-7 mb-2">
        What's your main goal?
      </label>
      <div className="flex flex-wrap gap-2">
        {GOALS.map((g) => {
          const active = g === goal
          return (
            <button
              key={g}
              onClick={() => setGoal(g)}
              className={`text-[15px] rounded-full px-4 py-2 transition-colors ${
                active
                  ? 'bg-brand text-white font-semibold'
                  : 'bg-ios-bg text-ios-label'
              }`}
            >
              {g}
            </button>
          )
        })}
      </div>
    </div>
  )
}

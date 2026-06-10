import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from '../lib/store'

interface Step {
  target: string
  title: string
  body: string
  place: 'top' | 'bottom'
}

const STEPS: Step[] = [
  {
    target: 'tour-banner',
    title: 'Your latest workout',
    body: 'Hoost detected a new workout. Tap here anytime to review it and run an AI analysis.',
    place: 'bottom',
  },
  {
    target: 'tour-week',
    title: 'Your week at a glance',
    body: 'A quick snapshot of your training — minutes, calories and heart rate.',
    place: 'bottom',
  },
  {
    target: 'tour-chat',
    title: 'Ask Hoost anything',
    body: 'Open the Hoost tab to chat with the AI about your workouts and health data — in plain language.',
    place: 'top',
  },
]

const TIP_W = 286
const PAD = 8
const GAP = 14
const SCREEN_H = 844
const SCREEN_W = 390

interface Rect {
  top: number
  left: number
  width: number
  height: number
}

export default function Tour() {
  const { endTour } = useApp()
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [rect, setRect] = useState<Rect | null>(null)

  useLayoutEffect(() => {
    const measure = () => {
      const el = document.getElementById(STEPS[step].target)
      const host = ref.current
      if (!el || !host) {
        setRect(null)
        return
      }
      const t = el.getBoundingClientRect()
      const h = host.getBoundingClientRect()
      setRect({
        top: t.top - h.top,
        left: t.left - h.left,
        width: t.width,
        height: t.height,
      })
    }
    measure()
    const id = window.setTimeout(measure, 80) // re-measure after entrance paint
    window.addEventListener('resize', measure)
    return () => {
      window.clearTimeout(id)
      window.removeEventListener('resize', measure)
    }
  }, [step])

  const s = STEPS[step]
  const isLast = step === STEPS.length - 1
  const next = () => (isLast ? endTour() : setStep((x) => x + 1))

  // Tooltip position
  let tip: React.CSSProperties
  if (rect) {
    const centerX = rect.left + rect.width / 2
    const left = Math.max(14, Math.min(centerX - TIP_W / 2, SCREEN_W - 14 - TIP_W))
    tip =
      s.place === 'bottom'
        ? { top: rect.top + rect.height + GAP, left }
        : { bottom: SCREEN_H - rect.top + GAP, left }
  } else {
    tip = { top: 320, left: (SCREEN_W - TIP_W) / 2 }
  }

  return (
    <div ref={ref} className="absolute inset-0 z-[60]">
      {/* Click-catcher — tap anywhere to advance */}
      <button
        onClick={next}
        aria-label="Next"
        className="absolute inset-0 cursor-default"
        style={{ background: rect ? 'transparent' : 'rgba(0,0,0,0.6)' }}
      />

      {/* Spotlight cutout */}
      {rect && (
        <motion.div
          className="absolute rounded-[18px] pointer-events-none"
          initial={false}
          animate={{
            top: rect.top - PAD,
            left: rect.left - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          style={{
            boxShadow: '0 0 0 2000px rgba(0,0,0,0.62)',
            border: '2px solid rgba(255,255,255,0.92)',
          }}
        />
      )}

      {/* Tooltip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute bg-white rounded-2xl shadow-2xl p-4"
          style={{ width: TIP_W, ...tip }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-[12px] font-semibold text-brand-dark">
            {step + 1} of {STEPS.length}
          </div>
          <div className="text-[17px] font-bold text-ios-label mt-0.5">
            {s.title}
          </div>
          <p className="text-[14px] text-ios-gray leading-snug mt-1">{s.body}</p>
          <div className="flex items-center justify-between mt-3.5">
            <button
              onClick={endTour}
              className="text-[14px] text-ios-gray font-medium active:opacity-50"
            >
              Skip
            </button>
            <button
              onClick={next}
              className="bg-brand text-white text-[15px] font-semibold rounded-full px-5 py-1.5 active:scale-95 transition-transform"
            >
              {isLast ? 'Got it' : 'Next'}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

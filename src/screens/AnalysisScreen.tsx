import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Sparkles, TrendingUp } from 'lucide-react'
import NavBar from '../components/NavBar'
import ScoreRing from '../components/ScoreRing'
import { computeScores, getWorkout, scoreColor } from '../lib/mock'
import { generateReply } from '../lib/ai'
import { useApp } from '../lib/store'

const STEPS = [
  'Reading your heart-rate data…',
  'Comparing with your recent training…',
  'Scoring this workout…',
]

export default function AnalysisScreen({ workoutId }: { workoutId: string }) {
  const { openChat, markAnalyzed } = useApp()
  const w = getWorkout(workoutId)
  const { overall, categories } = computeScores(w)
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState(0)

  useEffect(() => {
    markAnalyzed(w.id)
    const t1 = window.setInterval(
      () => setStep((s) => Math.min(s + 1, STEPS.length - 1)),
      450,
    )
    const t2 = window.setTimeout(() => setLoading(false), 1500)
    return () => {
      window.clearInterval(t1)
      window.clearTimeout(t2)
    }
  }, [w.id, markAnalyzed])

  if (loading) {
    return (
      <div className="absolute inset-0 flex flex-col bg-ios-bg">
        <NavBar title="Analysis" />
        <div className="flex-1 flex flex-col items-center justify-center px-10 -mt-10">
          <motion.div
            animate={{ scale: [1, 1.12, 1], rotate: [0, 8, -8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[68px] h-[68px] rounded-[20px] bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-lg shadow-brand/30"
          >
            <Sparkles size={34} color="white" strokeWidth={2.4} />
          </motion.div>
          <p className="mt-6 text-[16px] font-semibold text-ios-label">
            Hoost is analyzing
          </p>
          <motion.p
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-1 text-[14px] text-ios-gray text-center"
          >
            {STEPS[step]}
          </motion.p>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-ios-bg">
      <NavBar title="Analysis" />

      <div className="flex-1 overflow-y-auto no-scrollbar pt-[100px] pb-[110px] px-5">
        {/* Overall */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-card p-5 flex items-center gap-5"
        >
          <ScoreRing value={overall} size={92} stroke={9} color={scoreColor(overall)} />
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-brand-dark uppercase tracking-wide">
              Overall
            </p>
            <h1 className="text-[22px] font-bold text-ios-label leading-tight">
              {overall >= 75 ? 'Strong session' : overall >= 55 ? 'Solid effort' : 'Easy session'}
            </h1>
            <p className="text-[13.5px] text-ios-gray mt-0.5">
              {w.type} · {w.durationMin} min
            </p>
          </div>
        </motion.div>

        {/* Score categories */}
        <h2 className="text-[20px] font-bold text-ios-label mt-6 mb-2">Scores</h2>
        <div className="flex flex-col gap-2.5">
          {categories.map((c, i) => (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              className="bg-white rounded-2xl shadow-card p-4 flex items-center gap-4"
            >
              <ScoreRing
                value={c.value}
                size={56}
                stroke={6}
                color={scoreColor(c.value)}
                delay={0.1 * i}
              />
              <div className="min-w-0">
                <div className="text-[16px] font-semibold text-ios-label">
                  {c.label}
                </div>
                <div className="text-[13px] text-ios-gray leading-snug mt-0.5">
                  {c.blurb}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Plain-language insight */}
        <h2 className="text-[20px] font-bold text-ios-label mt-6 mb-2">
          What this means
        </h2>
        <div className="bg-white rounded-2xl shadow-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-brand-light flex items-center justify-center">
              <Sparkles size={15} color="#0FB890" strokeWidth={2.6} />
            </div>
            <span className="text-[14px] font-semibold text-ios-label">
              Hoost insight
            </span>
          </div>
          <p className="text-[14.5px] text-ios-label/90 leading-relaxed whitespace-pre-line">
            {generateReply('analyze my workout', w)}
          </p>
        </div>

        {/* Next step */}
        <div className="bg-white rounded-2xl shadow-card p-4 mt-3 flex gap-3">
          <TrendingUp size={20} color="#0FB890" strokeWidth={2.4} className="mt-0.5 shrink-0" />
          <div>
            <div className="text-[15px] font-semibold text-ios-label">
              Suggested next step
            </div>
            <p className="text-[13.5px] text-ios-gray leading-snug mt-0.5">
              Keep an easy aerobic day next, then you'll be fresh for another
              harder session later this week. Consider a lighter day if you feel
              tired.
            </p>
          </div>
        </div>

        <p className="text-[12px] text-ios-gray2 text-center mt-5 px-4 leading-snug">
          Scores are guidance signals, not medical evaluations.
        </p>
      </div>

      {/* Chat CTA */}
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-9 pt-3 bg-gradient-to-t from-ios-bg via-ios-bg to-transparent">
        <button
          onClick={() =>
            openChat(
              `I've analyzed your ${w.type.toLowerCase()} (overall ${overall}/100). What would you like to know? You can ask about intensity, zones, recovery, or how this compares to before.`,
            )
          }
          className="w-full h-[52px] rounded-2xl bg-brand text-white text-[17px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-brand/25"
        >
          <MessageCircle size={20} strokeWidth={2.4} />
          Ask Hoost a follow-up
        </button>
      </div>
    </div>
  )
}

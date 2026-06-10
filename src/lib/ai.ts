// ---------------------------------------------------------------------------
// Hoost — scripted insight engine (demo).
// No external API: responses are generated locally from the sample data so the
// demo always works offline. Language stays wellness-focused, never medical.
// ---------------------------------------------------------------------------

import { computeScores, latestWorkout, profile, weekly, Workout } from './mock'

export const suggestedQuestions = [
  'Analyze my last workout',
  'Was this workout too intense?',
  'What does my heart rate say?',
  'Did I spend enough time in the right zones?',
  'Should I rest tomorrow?',
  'How does this compare to before?',
  'What should I focus on next week?',
]

const DISCLAIMER =
  'Hoost shares wellness and fitness insights, not medical advice. For health concerns, please talk to a professional.'

function pct(n: number) {
  return `${Math.round(n)}%`
}

export function generateReply(input: string, w: Workout = latestWorkout): string {
  const q = input.toLowerCase()
  const { overall, categories } = computeScores(w)
  const find = (k: string) => categories.find((c) => c.key === k)!
  const hardMinutes = w.zones.slice(3).reduce((s, z) => s + z.minutes, 0)
  const topZone = [...w.zones].sort((a, b) => b.minutes - a.minutes)[0]

  // intensity / too hard
  if (/(intens|too hard|push|overdo|hard)/.test(q)) {
    return (
      `This ${w.type.toLowerCase()} looks moderately-to-fairly intense — Intensity scored ${find('intensity').value}/100.\n\n` +
      `Your average heart rate was ${w.avgHr} bpm and it peaked at ${w.maxHr} bpm, with ${hardMinutes} min spent in the harder zones (Z4–Z5). That's a meaningful effort but within a normal range for this kind of session.\n\n` +
      `If your legs feel heavy or sleep was short, it's perfectly fine to take a lighter day next.`
    )
  }

  // heart rate graph
  if (/(heart rate|hr\b|bpm|graph|pulse)/.test(q)) {
    return (
      `Here's what your heart-rate trace shows for the ${w.type.toLowerCase()}:\n\n` +
      `• It climbed steadily through your warm-up, then settled around ${w.avgHr} bpm.\n` +
      `• You touched a max of ${w.maxHr} bpm during the hardest stretch.\n` +
      `• The cool-down brought it back down nicely at the end.\n\n` +
      `That shape is a healthy effort curve — a gradual build rather than spiking right away.`
    )
  }

  // zones
  if (/(zone|z[1-5]|cardio)/.test(q)) {
    return (
      `Your time-in-zone breakdown for this session:\n\n` +
      w.zones
        .map((z) => `• ${z.label} ${z.name}: ${z.minutes} min`)
        .join('\n') +
      `\n\nYou spent the most time in ${topZone.label} (${topZone.name}). Cardio load scored ${find('cardio').value}/100 — a solid aerobic stimulus for "${profile.goal}".`
    )
  }

  // rest / recovery / tomorrow
  if (/(rest|recover|tomorrow|sleep|tired|day off)/.test(q)) {
    return (
      `Recovery awareness scored ${find('recovery').value}/100 for today.\n\n` +
      `You've trained ${weekly.workoutCount} times this week (${weekly.totalMinutes} min total). After a session like this, a mix of easy movement and good sleep usually helps you bounce back.\n\n` +
      `If you feel rested tomorrow, a lighter aerobic day works well; if you feel tired, consider taking it easy. Listen to how your body feels.`
    )
  }

  // compare / previous / trend
  if (/(compare|previous|before|last time|trend|improv|progress)/.test(q)) {
    return (
      `Compared with your recent weeks:\n\n` +
      `• Workouts this week: ${weekly.workoutCount} (${weekly.vsLastWeekWorkouts >= 0 ? '+' : ''}${weekly.vsLastWeekWorkouts} vs last week)\n` +
      `• Total active time: ${weekly.totalMinutes} min\n` +
      `• Average heart rate across the week: ${weekly.avgHr} bpm\n\n` +
      `Your consistency score is ${find('consistency').value}/100 — you're keeping a steady rhythm, which matters more for progress than any single session.`
    )
  }

  // calories
  if (/(calorie|burn|energy|kcal)/.test(q)) {
    return (
      `You burned about ${w.calories} kcal in ${w.durationMin} min — roughly ${Math.round(
        w.calories / w.durationMin,
      )} kcal/min.\n\n` +
      `Calorie burn shifts with intensity, duration, and how your watch reads effort, so small differences between sessions are normal.`
    )
  }

  // next week / focus / plan / goal
  if (/(next week|focus|plan|goal|should i do|recommend)/.test(q)) {
    return (
      `For your "${profile.goal}" goal, here's a simple focus for next week:\n\n` +
      `• Keep 3–4 sessions to protect your consistency (currently ${find('consistency').value}/100).\n` +
      `• Mix one harder session like today with 1–2 easy aerobic days.\n` +
      `• Leave at least one lighter or rest day for recovery.\n\n` +
      `Small, steady weeks beat occasional hard ones.`
    )
  }

  // analyze (generic, default)
  if (/(analy|summar|review|how was|how did)/.test(q)) {
    return (
      `Here's your ${w.type.toLowerCase()} at a glance — overall ${overall}/100.\n\n` +
      `• ${w.durationMin} min, ${w.calories} kcal${w.distanceKm ? `, ${w.distanceKm} km` : ''}\n` +
      `• Avg HR ${w.avgHr} bpm, peak ${w.maxHr} bpm\n` +
      `• ${hardMinutes} min in harder zones (Z4–Z5)\n\n` +
      `${find('intensity').blurb}\n\n${find('recovery').blurb}`
    )
  }

  // fallback
  return (
    `Good question! Based on your latest ${w.type.toLowerCase()} (${w.durationMin} min, avg HR ${w.avgHr} bpm, overall ${overall}/100), I can break down intensity, heart-rate zones, recovery, or how this week compares to before.\n\n` +
    `Try asking "analyze my last workout" or "should I rest tomorrow?"\n\n${DISCLAIMER}`
  )
}

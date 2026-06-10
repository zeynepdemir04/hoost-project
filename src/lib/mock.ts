// ---------------------------------------------------------------------------
// Hoost — sample Apple Health-style data (no real HealthKit; demo only)
// ---------------------------------------------------------------------------

export type Goal = 'General fitness' | 'Endurance' | 'Fat loss' | 'Consistency'

export interface Zone {
  label: string // Z1..Z5
  name: string
  minutes: number
  color: string
}

export interface Workout {
  id: string
  type: string
  icon: 'run' | 'strength' | 'cycle' | 'walk' | 'swim'
  /** e.g. "Today, 8:12 AM" */
  when: string
  /** sort key, higher = more recent */
  order: number
  durationMin: number
  calories: number
  avgHr: number
  maxHr: number
  distanceKm?: number
  /** per-minute heart-rate samples */
  hrSeries: number[]
  zones: Zone[]
  isNew?: boolean
}

export interface ScoreCategory {
  key: string
  label: string
  value: number // 0..100
  blurb: string
}

export const profile = {
  name: '',
  goal: 'General fitness' as Goal,
  age: 31,
  restingHr: 58,
}

// --- heart-rate sample generators ------------------------------------------
// Deterministic shapes so charts look intentional, not random noise.

function runShape(n: number, base: number, peak: number): number[] {
  const out: number[] = []
  for (let i = 0; i < n; i++) {
    const p = i / (n - 1)
    let v: number
    if (p < 0.12) v = base + (peak - base) * (p / 0.12) * 0.85 // warmup
    else if (p > 0.88) v = peak - (peak - base) * ((p - 0.88) / 0.12) * 0.9 // cooldown
    else {
      // intervals: ride near peak with surges
      const wobble = Math.sin(p * Math.PI * 7) * 6 + Math.sin(p * Math.PI * 23) * 3
      v = peak - 8 + wobble + (p > 0.5 ? 4 : 0)
    }
    out.push(Math.round(v))
  }
  return out
}

function steadyShape(n: number, base: number, peak: number): number[] {
  const out: number[] = []
  for (let i = 0; i < n; i++) {
    const p = i / (n - 1)
    const ramp = p < 0.1 ? p / 0.1 : 1
    const wobble = Math.sin(p * Math.PI * 5) * 4
    out.push(Math.round(base + (peak - base) * 0.7 * ramp + wobble))
  }
  return out
}

function zones(z1: number, z2: number, z3: number, z4: number, z5: number): Zone[] {
  return [
    { label: 'Z1', name: 'Very light', minutes: z1, color: '#A0C4FF' },
    { label: 'Z2', name: 'Light', minutes: z2, color: '#48BFA5' },
    { label: 'Z3', name: 'Moderate', minutes: z3, color: '#34C759' },
    { label: 'Z4', name: 'Hard', minutes: z4, color: '#FF9500' },
    { label: 'Z5', name: 'Maximum', minutes: z5, color: '#FF3B30' },
  ]
}

export const workouts: Workout[] = [
  {
    id: 'w1',
    type: 'Outdoor Run',
    icon: 'run',
    when: 'Today, 8:12 AM',
    order: 100,
    durationMin: 42,
    calories: 438,
    avgHr: 152,
    maxHr: 178,
    distanceKm: 6.4,
    hrSeries: runShape(44, 96, 178),
    zones: zones(4, 9, 16, 10, 3),
    isNew: true,
  },
  {
    id: 'w2',
    type: 'Strength Training',
    icon: 'strength',
    when: 'Yesterday, 7:05 PM',
    order: 90,
    durationMin: 51,
    calories: 312,
    avgHr: 121,
    maxHr: 149,
    hrSeries: steadyShape(40, 80, 149),
    zones: zones(14, 22, 11, 4, 0),
  },
  {
    id: 'w3',
    type: 'Indoor Cycling',
    icon: 'cycle',
    when: 'Mon, 6:40 AM',
    order: 80,
    durationMin: 38,
    calories: 401,
    avgHr: 146,
    maxHr: 171,
    distanceKm: 18.2,
    hrSeries: runShape(38, 92, 171),
    zones: zones(3, 8, 15, 9, 3),
  },
  {
    id: 'w4',
    type: 'Walk',
    icon: 'walk',
    when: 'Sun, 5:20 PM',
    order: 70,
    durationMin: 32,
    calories: 138,
    avgHr: 98,
    maxHr: 116,
    distanceKm: 2.9,
    hrSeries: steadyShape(32, 72, 116),
    zones: zones(22, 9, 1, 0, 0),
  },
]

export const latestWorkout = workouts[0]

export function getWorkout(id: string): Workout {
  return workouts.find((w) => w.id === id) ?? latestWorkout
}

// --- weekly snapshot --------------------------------------------------------

export const weekly = {
  workoutCount: 4,
  totalMinutes: 163,
  totalCalories: 1289,
  avgHr: 129,
  vsLastWeekWorkouts: +1,
  // minutes trained per day, Mon..Sun
  perDay: [38, 0, 51, 0, 42, 0, 32],
  dayLabels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
}

// --- scoring model ----------------------------------------------------------
// Simple, explainable, non-medical. Derived from the workout's own metrics.

function clamp(n: number) {
  return Math.max(5, Math.min(99, Math.round(n)))
}

export function computeScores(w: Workout): {
  overall: number
  categories: ScoreCategory[]
} {
  const hardMinutes = w.zones.slice(3).reduce((s, z) => s + z.minutes, 0)
  const hrRange = w.maxHr - profile.restingHr
  const intensity = clamp(((w.avgHr - profile.restingHr) / hrRange) * 100 + 8)
  const cardio = clamp((hardMinutes / Math.max(w.durationMin, 1)) * 180 + 30)
  const consistency = clamp(60 + weekly.workoutCount * 7)
  const recovery = clamp(100 - Math.max(0, intensity - 60) * 0.9)
  const goalAlign = clamp(
    profile.goal === 'General fitness'
      ? 82
      : profile.goal === 'Endurance'
        ? 60 + (w.distanceKm ?? 0) * 3
        : 70,
  )

  const categories: ScoreCategory[] = [
    {
      key: 'intensity',
      label: 'Intensity',
      value: intensity,
      blurb: `Avg HR ${w.avgHr} bpm with a peak of ${w.maxHr} — this session ran a bit above your recent average.`,
    },
    {
      key: 'cardio',
      label: 'Cardio load',
      value: cardio,
      blurb: `${hardMinutes} min in the harder zones (Z4–Z5) gave your heart and lungs solid work.`,
    },
    {
      key: 'consistency',
      label: 'Consistency',
      value: consistency,
      blurb: `${weekly.workoutCount} workouts this week (${weekly.vsLastWeekWorkouts >= 0 ? '+' : ''}${weekly.vsLastWeekWorkouts} vs last week). Nice rhythm.`,
    },
    {
      key: 'recovery',
      label: 'Recovery awareness',
      value: recovery,
      blurb: `Balanced against your recent training load. Consider a lighter day if you feel tired.`,
    },
    {
      key: 'goal',
      label: 'Goal alignment',
      value: goalAlign,
      blurb: `Lines up well with your "${profile.goal}" goal.`,
    },
  ]

  const overall = clamp(
    categories.reduce((s, c) => s + c.value, 0) / categories.length,
  )
  return { overall, categories }
}

export function scoreColor(v: number): string {
  if (v >= 75) return '#34C759'
  if (v >= 55) return '#0FB890'
  if (v >= 40) return '#FF9500'
  return '#FF3B30'
}

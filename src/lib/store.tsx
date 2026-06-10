import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { generateReply } from './ai'
import { getWorkout, latestWorkout, profile, type Goal } from './mock'

export type Tab = 'today' | 'chat' | 'profile'
export type StackName = 'workout' | 'analysis'

export interface StackItem {
  name: StackName
  workoutId: string
}

export interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  text: string
  typing?: boolean
}

interface Store {
  connected: boolean
  userName: string
  connect: (name: string, goal: Goal) => void
  disconnect: () => void

  tourActive: boolean
  endTour: () => void

  tab: Tab
  setTab: (t: Tab) => void

  stack: StackItem[]
  push: (item: StackItem) => void
  pop: () => void

  analyzedIds: Set<string>
  markAnalyzed: (id: string) => void

  chat: ChatMessage[]
  sendUser: (text: string) => void
  /** Jump to the chat tab, optionally seeding a contextual assistant note. */
  openChat: (seed?: string) => void
}

const Ctx = createContext<Store | null>(null)

function makeGreeting(name: string): ChatMessage {
  return {
    id: 0,
    role: 'assistant',
    text: `Hi ${name} 👋 I'm Hoost. Ask me anything about your workouts or health data — try "analyze my last workout".`,
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(false)
  const [userName, setUserName] = useState('')
  const [tourActive, setTourActive] = useState(false)
  const [tab, setTab] = useState<Tab>('today')
  const [stack, setStack] = useState<StackItem[]>([])
  const [analyzedIds, setAnalyzed] = useState<Set<string>>(new Set())
  const [chat, setChat] = useState<ChatMessage[]>([])
  const idRef = useRef(1)

  const nextId = () => idRef.current++

  const connect = useCallback((name: string, goal: Goal) => {
    const clean = name.trim() || 'there'
    profile.name = clean
    profile.goal = goal
    setUserName(clean)
    setChat([makeGreeting(clean)])
    setConnected(true)
    setTourActive(true)
  }, [])
  const disconnect = useCallback(() => {
    setConnected(false)
    setUserName('')
    setTourActive(false)
    setStack([])
    setTab('today')
    setAnalyzed(new Set())
    setChat([])
  }, [])
  const endTour = useCallback(() => setTourActive(false), [])
  const push = useCallback(
    (item: StackItem) => setStack((s) => [...s, item]),
    [],
  )
  const pop = useCallback(() => setStack((s) => s.slice(0, -1)), [])
  const markAnalyzed = useCallback(
    (id: string) => setAnalyzed((s) => new Set(s).add(id)),
    [],
  )

  const respond = useCallback((text: string) => {
    const assistantId = nextId()
    setChat((c) => [
      ...c,
      { id: assistantId, role: 'assistant', text: '', typing: true },
    ])
    const delay = 750 + Math.min(text.length * 12, 900)
    window.setTimeout(() => {
      const reply = generateReply(text, latestWorkout)
      setChat((c) =>
        c.map((m) =>
          m.id === assistantId ? { ...m, text: reply, typing: false } : m,
        ),
      )
    }, delay)
  }, [])

  const sendUser = useCallback(
    (text: string) => {
      const t = text.trim()
      if (!t) return
      setChat((c) => [...c, { id: nextId(), role: 'user', text: t }])
      respond(t)
    },
    [respond],
  )

  const openChat = useCallback(
    (seed?: string) => {
      setStack([])
      setTab('chat')
      if (seed) {
        setChat((c) => [
          ...c,
          { id: idRef.current++, role: 'assistant', text: seed },
        ])
      }
    },
    [],
  )

  const value: Store = {
    connected,
    userName,
    connect,
    disconnect,
    tourActive,
    endTour,
    tab,
    setTab,
    stack,
    push,
    pop,
    analyzedIds,
    markAnalyzed,
    chat,
    sendUser,
    openChat,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp(): Store {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp must be used within AppProvider')
  return v
}

export { getWorkout }

import { House, MessageCircle, CircleUser } from 'lucide-react'
import { useApp, type Tab } from '../lib/store'

const TABS: { id: Tab; label: string; Icon: typeof House }[] = [
  { id: 'today', label: 'Today', Icon: House },
  { id: 'chat', label: 'Hoost', Icon: MessageCircle },
  { id: 'profile', label: 'Profile', Icon: CircleUser },
]

export default function TabBar() {
  const { tab, setTab } = useApp()
  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 h-[83px] bg-white/80 backdrop-blur-xl border-t border-ios-sep/80">
      <div className="flex items-stretch justify-around pt-2 px-2">
        {TABS.map(({ id, label, Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              id={id === 'chat' ? 'tour-chat' : undefined}
              onClick={() => setTab(id)}
              className="flex flex-col items-center justify-center gap-1 flex-1 py-1"
            >
              <Icon
                size={26}
                strokeWidth={active ? 2.4 : 2}
                color={active ? '#0FB890' : '#9A9AA0'}
                fill={active ? '#0FB890' : 'none'}
                fillOpacity={active ? 0.12 : 0}
              />
              <span
                className="text-[10px] font-medium"
                style={{ color: active ? '#0A9C79' : '#9A9AA0' }}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

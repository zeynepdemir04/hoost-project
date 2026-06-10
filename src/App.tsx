import { AnimatePresence, motion } from 'framer-motion'
import PhoneFrame from './components/PhoneFrame'
import TabBar from './components/TabBar'
import Tour from './components/Tour'
import OnboardingScreen from './screens/OnboardingScreen'
import HomeScreen from './screens/HomeScreen'
import ChatScreen from './screens/ChatScreen'
import ProfileScreen from './screens/ProfileScreen'
import WorkoutDetailScreen from './screens/WorkoutDetailScreen'
import AnalysisScreen from './screens/AnalysisScreen'
import { useApp, type StackItem } from './lib/store'

function StackScreen({ item }: { item: StackItem }) {
  if (item.name === 'workout')
    return <WorkoutDetailScreen workoutId={item.workoutId} />
  return <AnalysisScreen workoutId={item.workoutId} />
}

export default function App() {
  const { connected, tab, stack, tourActive } = useApp()

  return (
    <PhoneFrame>
      {!connected ? (
        <OnboardingScreen />
      ) : (
        <>
          {/* Base tab content */}
          {tab === 'today' && <HomeScreen />}
          {tab === 'chat' && <ChatScreen />}
          {tab === 'profile' && <ProfileScreen />}

          {/* Pushed navigation stack (slides over the tab) */}
          <AnimatePresence>
            {stack.map((item, i) => (
              <motion.div
                key={`${i}-${item.name}`}
                className="absolute inset-0 z-30"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              >
                <StackScreen item={item} />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Tab bar only at the tab level */}
          {stack.length === 0 && <TabBar />}

          {/* First-run guided tour, over the Today tab */}
          {tourActive && tab === 'today' && stack.length === 0 && <Tour />}
        </>
      )}
    </PhoneFrame>
  )
}

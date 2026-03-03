import { RTLProvider } from '@/components/layout/RTLProvider'
import { useGameStore } from '@/stores/useGameStore'
import { WelcomeScreen } from '@/screens/WelcomeScreen'
import { ExplorerScreen } from '@/screens/ExplorerScreen'
import { ArtifactScreen } from '@/screens/ArtifactScreen'
import { RewardScreen } from '@/screens/RewardScreen'

function ScreenRouter() {
  const { screen } = useGameStore()

  switch (screen) {
    case 'welcome':
      return <WelcomeScreen />
    case 'explorer':
      return <ExplorerScreen />
    case 'artifact':
      return <ArtifactScreen />
    case 'reward':
      return <RewardScreen />
    default:
      return <WelcomeScreen />
  }
}

export default function App() {
  return (
    <RTLProvider>
      <ScreenRouter />
    </RTLProvider>
  )
}

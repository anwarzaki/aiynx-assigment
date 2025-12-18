import { useRef } from 'react'
import { TopBar } from '@/components/layout/TopBar'
import { LeftRail } from '@/components/layout/LeftRail'
import { RightPanel } from '@/components/layout/RightPanel'
import { Canvas } from '@/components/Canvas'

function App() {
  const fitViewRef = useRef<(() => void) | null>(null)

  const handleFitView = () => {
    if (fitViewRef.current) {
      fitViewRef.current()
    }
  }

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <TopBar onFitView={handleFitView} />

      <div className="flex-1 flex overflow-hidden">
        <LeftRail />

        <div className="flex-1 relative">
          <Canvas onFitView={(fn: () => void) => { fitViewRef.current = fn }} />
        </div>

        <RightPanel />
      </div>
    </div>
  )
}

export default App

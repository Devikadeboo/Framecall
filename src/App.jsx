import ShootInfoForm from './components/ShootInfoForm'
import SceneManager from './components/SceneManager'
import CastManager from './components/CastManager'
import CallSheet from './components/CallSheet'
import { useCallSheet } from './hooks/useCallSheet'

function App() {
  const { shoot, scenes, cast, setShoot, setScenes, setCast } = useCallSheet()

  return (
    <main className="app">
      <header>
        <h1>FRAMECALL</h1>
        <p>Plan your shoot day and share the call sheet.</p>
      </header>

      <div className="layout">
        <div className="editor">
          <ShootInfoForm shoot={shoot} onChange={setShoot} />
          <SceneManager scenes={scenes} onChange={setScenes} />
          <CastManager cast={cast} onChange={setCast} />
        </div>
        <CallSheet shoot={shoot} scenes={scenes} cast={cast} />
      </div>
    </main>
  )
}

export default App



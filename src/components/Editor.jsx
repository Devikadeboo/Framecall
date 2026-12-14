import ShootInfoForm from './ShootInfoForm'
import SceneManager from './SceneManager'
import CastManager from './CastManager'
import CallSheet from './CallSheet'
import ShareButton from './ShareButton'
import { useCallSheet } from '../hooks/useCallSheet'

function Editor() {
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
        <div className="editor">
          <ShareButton data={{ shoot, scenes, cast }} />
          <CallSheet shoot={shoot} scenes={scenes} cast={cast} />
        </div>
      </div>
    </main>
  )
}

export default Editor

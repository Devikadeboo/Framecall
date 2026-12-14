import ShootInfoForm from './ShootInfoForm'
import SceneManager from './SceneManager'
import CastManager from './CastManager'
import CallSheet from './CallSheet'
import ShareButton from './ShareButton'
import PrintButton from './PrintButton'
import { useCallSheet } from '../hooks/useCallSheet'

function Editor() {
  const { shoot, scenes, cast, setShoot, setScenes, setCast } = useCallSheet()

  return (
    <main className="app">
      <header className="no-print">
        <h1>FRAMECALL</h1>
        <p>Plan your shoot day and share the call sheet.</p>
      </header>

      <div className="layout">
        <div className="editor no-print">
          <ShootInfoForm shoot={shoot} onChange={setShoot} />
          <SceneManager scenes={scenes} onChange={setScenes} />
          <CastManager cast={cast} onChange={setCast} />
        </div>
        <div className="editor">
          <div className="editor no-print">
            <PrintButton />
            <ShareButton data={{ shoot, scenes, cast }} />
          </div>
          <CallSheet shoot={shoot} scenes={scenes} cast={cast} />
        </div>
      </div>
    </main>
  )
}

export default Editor


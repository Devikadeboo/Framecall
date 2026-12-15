import { useState } from 'react'
import ShootInfoForm from './ShootInfoForm'
import SceneManager from './SceneManager'
import CastManager from './CastManager'
import CallSheet from './CallSheet'
import ShareButton from './ShareButton'
import PrintButton from './PrintButton'
import { useCallSheet } from '../hooks/useCallSheet'
import { createSampleData } from '../data/sampleData'
import { emptyCallSheet } from '../utils/callSheetData'

function Editor() {
  const { shoot, scenes, cast, setShoot, setScenes, setCast } = useCallSheet()
  const [version, setVersion] = useState(0)

  function replaceAll(data, question) {
    const hasData = scenes.length || cast.length || Object.values(shoot).some(Boolean)
    if (hasData && !window.confirm(question)) return

    setShoot(data.shoot)
    setScenes(data.scenes)
    setCast(data.cast)
    setVersion(version + 1)
  }

  return (
    <main className="app">
      <header className="no-print">
        <h1>FRAMECALL</h1>
        <p>Plan your shoot day and share the call sheet.</p>
        <div className="actions">
          <button type="button" onClick={() => replaceAll(createSampleData(), 'Replace your data with the sample?')}>
            Load sample data
          </button>
          <button type="button" onClick={() => replaceAll(emptyCallSheet, 'Clear the whole call sheet?')}>
            Clear all
          </button>
        </div>
        <br />
      </header>

      <div className="layout" key={version}>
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

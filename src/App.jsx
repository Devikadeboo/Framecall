import { useState } from 'react'
import ShootInfoForm from './components/ShootInfoForm'
import SceneManager from './components/SceneManager'
import CallSheet from './components/CallSheet'

function App() {
  const [shoot, setShoot] = useState({ date: '', location: '', callTime: '' })
  const [scenes, setScenes] = useState([])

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
        </div>
        <CallSheet shoot={shoot} scenes={scenes} />
      </div>
    </main>
  )
}

export default App

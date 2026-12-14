import { useState } from 'react'
import ShootInfoForm from './components/ShootInfoForm'
import CallSheet from './components/CallSheet'

function App() {
  const [shoot, setShoot] = useState({ date: '', location: '', callTime: '' })

  return (
    <main className="app">
      <header>
        <h1>FRAMECALL</h1>
        <p>Plan your shoot day and share the call sheet.</p>
      </header>

      <div className="layout">
        <ShootInfoForm shoot={shoot} onChange={setShoot} />
        <CallSheet shoot={shoot} />
      </div>
    </main>
  )
}

export default App
import { useEffect, useState } from 'react'
import Editor from './components/Editor'
import SharedView from './components/SharedView'
import { readShareLink } from './utils/shareLink'

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const shared = readShareLink(hash)

  return shared ? <SharedView shared={shared} /> : <Editor />
}

export default App




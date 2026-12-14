import { useState } from 'react'
import { createShareLink } from '../utils/shareLink'

function ShareButton({ data }) {
  const [link, setLink] = useState('')
  const [message, setMessage] = useState('')

  async function handleShare() {
    const url = createShareLink(data)
    setLink(url)

    try {
      await navigator.clipboard.writeText(url)
      setMessage('Link copied. Copy it again after any changes.')
    } catch {
      setMessage('Copy the link below.')
    }
  }

  return (
    <div className="panel">
      <button type="button" onClick={handleShare}>Copy share link</button>
      {link && (
        <>
          <p role="status">{message}</p>
          <input readOnly value={link} aria-label="Share link" onFocus={(e) => e.target.select()} />
        </>
      )}
    </div>
  )
}

export default ShareButton

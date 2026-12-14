import { useState } from 'react'
import { formatTime } from '../utils/formatters'
import { sortByTime } from '../utils/sortByTime'

const emptyMember = { actor: '', character: '', callTime: '' }

function CastManager({ cast, onChange }) {
  const [draft, setDraft] = useState(emptyMember)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setDraft({ ...draft, [name]: value })
    setError('')
  }

  function resetForm() {
    setDraft(emptyMember)
    setEditingId(null)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const actor = draft.actor.trim()
    const character = draft.character.trim()

    if (!actor || !character || !draft.callTime) {
      setError("Enter the actor's name, character and call time.")
      return
    }

    const isDuplicate = cast.some(
      (member) =>
        member.id !== editingId &&
        member.actor.toLowerCase() === actor.toLowerCase() &&
        member.character.toLowerCase() === character.toLowerCase(),
    )
    if (isDuplicate) {
      setError(`${actor} is already listed as ${character}.`)
      return
    }

    const saved = { id: editingId ?? crypto.randomUUID(), actor, character, callTime: draft.callTime }

    onChange(
      editingId
        ? cast.map((member) => (member.id === editingId ? saved : member))
        : [...cast, saved],
    )
    resetForm()
  }

  function startEdit(member) {
    setDraft({ actor: member.actor, character: member.character, callTime: member.callTime })
    setEditingId(member.id)
    setError('')
  }

  function handleDelete(target) {
    if (!window.confirm(`Remove ${target.actor} from the cast?`)) return
    onChange(cast.filter((member) => member.id !== target.id))
    if (target.id === editingId) resetForm()
  }

  return (
    <section className="panel">
      <h2>Cast</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Actor name
          <input name="actor" value={draft.actor} onChange={handleChange} maxLength={60} />
        </label>
        <label>
          Character name
          <input name="character" value={draft.character} onChange={handleChange} maxLength={60} />
        </label>
        <label>
          Call time
          <input type="time" name="callTime" value={draft.callTime} onChange={handleChange} />
        </label>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="actions">
          <button type="submit">{editingId ? 'Save changes' : 'Add cast member'}</button>
          {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
        </div>
      </form>

      {cast.length === 0 ? (
        <p className="empty">No cast yet. Add your first cast member above.</p>
      ) : (
        <ul className="list">
          {sortByTime(cast, 'callTime').map((member) => (
            <li key={member.id}>
              <strong>{formatTime(member.callTime)}, {member.actor}</strong>
              <span>as {member.character}</span>
              <div className="actions">
                <button type="button" onClick={() => startEdit(member)}>Edit</button>
                <button type="button" onClick={() => handleDelete(member)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CastManager

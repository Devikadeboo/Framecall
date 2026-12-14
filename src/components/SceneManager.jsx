import { useState } from 'react'
import { formatTime } from '../utils/formatters'
import { sortByTime } from '../utils/sortByTime'

const emptyScene = { number: '', description: '', time: '' }

function SceneManager({ scenes, onChange }) {
  const [draft, setDraft] = useState(emptyScene)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setDraft({ ...draft, [name]: value })
    setError('')
  }

  function resetForm() {
    setDraft(emptyScene)
    setEditingId(null)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const number = draft.number.trim()
    const description = draft.description.trim()

    if (!number || !description || !draft.time) {
      setError('Enter a scene number, description and shooting time.')
      return
    }

    const isDuplicate = scenes.some(
      (scene) => scene.id !== editingId && scene.number.toLowerCase() === number.toLowerCase(),
    )
    if (isDuplicate) {
      setError(`Scene ${number} is already on the schedule.`)
      return
    }

    const saved = { id: editingId ?? crypto.randomUUID(), number, description, time: draft.time }

    onChange(
      editingId
        ? scenes.map((scene) => (scene.id === editingId ? saved : scene))
        : [...scenes, saved],
    )
    resetForm()
  }

  function startEdit(scene) {
    setDraft({ number: scene.number, description: scene.description, time: scene.time })
    setEditingId(scene.id)
    setError('')
  }

  function handleDelete(target) {
    if (!window.confirm(`Delete scene ${target.number}?`)) return
    onChange(scenes.filter((scene) => scene.id !== target.id))
    if (target.id === editingId) resetForm()
  }

  return (
    <section className="panel">
      <h2>Scenes</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Scene number
          <input name="number" value={draft.number} onChange={handleChange} maxLength={10} />
        </label>
        <label>
          Description
          <input name="description" value={draft.description} onChange={handleChange} maxLength={150} />
        </label>
        <label>
          Shooting time
          <input type="time" name="time" value={draft.time} onChange={handleChange} />
        </label>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="actions">
          <button type="submit">{editingId ? 'Save changes' : 'Add scene'}</button>
          {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
        </div>
      </form>

      {scenes.length === 0 ? (
        <p className="empty">No scenes yet. Add your first scene above.</p>
      ) : (
        <ul className="list">
          {sortByTime(scenes, 'time').map((scene) => (
            <li key={scene.id}>
              <strong>{formatTime(scene.time)}, scene {scene.number}</strong>
              <span>{scene.description}</span>
              <div className="actions">
                <button type="button" onClick={() => startEdit(scene)}>Edit</button>
                <button type="button" onClick={() => handleDelete(scene)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default SceneManager

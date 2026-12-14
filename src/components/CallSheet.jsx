import { formatDate, formatTime } from '../utils/formatters'
import { sortByTime } from '../utils/sortByTime'

function CallSheet({ shoot, scenes, cast }) {
  return (
    <section className="panel sheet">
      <h2>Call sheet</h2>
      <p>General call</p>
      <p className="call-time">{formatTime(shoot.callTime)}</p>
      <p><strong>{formatDate(shoot.date)}</strong></p>
      <p>{shoot.location || 'Location not set'}</p>

      <h3>Scene schedule</h3>
      {scenes.length === 0 ? (
        <p className="empty">No scenes scheduled.</p>
      ) : (
        <ul className="list">
          {sortByTime(scenes, 'time').map((scene) => (
            <li key={scene.id}>
              <strong>{formatTime(scene.time)}, scene {scene.number}</strong>
              <span>{scene.description}</span>
            </li>
          ))}
        </ul>
      )}

      <h3>Cast calls</h3>
      {cast.length === 0 ? (
        <p className="empty">No cast listed.</p>
      ) : (
        <ul className="list">
          {sortByTime(cast, 'callTime').map((member) => (
            <li key={member.id}>
              <strong>{formatTime(member.callTime)}, {member.actor}</strong>
              <span>as {member.character}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CallSheet


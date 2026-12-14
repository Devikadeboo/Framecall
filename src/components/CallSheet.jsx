import { formatDate, formatTime } from '../utils/formatters'

function CallSheet({ shoot }) {
  return (
    <section className="panel sheet">
      <h2>Call sheet</h2>
      <p>General call</p>
      <p className="call-time">{formatTime(shoot.callTime)}</p>
      <p><strong>{formatDate(shoot.date)}</strong></p>
      <p>{shoot.location || 'Location not set'}</p>
    </section>
  )
}

export default CallSheet
export function formatDate(date) {
  if (!date) return 'Date not set'

  return new Date(`${date}T00:00`).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatTime(time) {
  if (!time) return '--:--'

  const [hours, minutes] = time.split(':').map(Number)
  const period = hours >= 12 ? 'PM' : 'AM'

  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${period}`
}
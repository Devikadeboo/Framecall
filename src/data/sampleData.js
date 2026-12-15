function tomorrow() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${date.getFullYear()}-${month}-${day}`
}

export function createSampleData() {
  return {
    shoot: { date: tomorrow(), location: 'Fort Kochi Beach, Kochi', callTime: '06:00' },
    scenes: [
      { id: 's1', number: '4', description: 'Meera waits by the fishing nets at sunrise', time: '07:00' },
      { id: 's2', number: '7', description: 'Arjun and Meera talk at a tea stall', time: '09:30' },
      { id: 's3', number: '12', description: 'Chase through the market lane', time: '14:00' },
    ],
    cast: [
      { id: 'c1', actor: 'Anjali Nair', character: 'Meera', callTime: '05:30' },
      { id: 'c2', actor: 'Rahul Menon', character: 'Arjun', callTime: '08:00' },
      { id: 'c3', actor: 'Faisal K', character: 'Tea stall owner', callTime: '08:45' },
    ],
  }
}

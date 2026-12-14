export const emptyCallSheet = {
  shoot: { date: '', location: '', callTime: '' },
  scenes: [],
  cast: [],
}

function hasTextFields(item, keys) {
  return Boolean(item) && keys.every((key) => typeof item[key] === 'string')
}

export function isValidCallSheet(data) {
  return (
    Boolean(data) &&
    hasTextFields(data.shoot, ['date', 'location', 'callTime']) &&
    Array.isArray(data.scenes) &&
    data.scenes.every((scene) => hasTextFields(scene, ['id', 'number', 'description', 'time'])) &&
    Array.isArray(data.cast) &&
    data.cast.every((member) => hasTextFields(member, ['id', 'actor', 'character', 'callTime']))
  )
}

export function sortByTime(items, key) {
  return [...items].sort((a, b) => a[key].localeCompare(b[key]))
}

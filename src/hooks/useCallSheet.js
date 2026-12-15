import { useEffect, useState } from 'react'
import { emptyCallSheet, isValidCallSheet } from '../utils/callSheetData'

const STORAGE_KEY = 'framecall-data'

function loadCallSheet() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return isValidCallSheet(saved) ? saved : emptyCallSheet
  } catch {
    return emptyCallSheet
  }
}

export function useCallSheet() {
  const [data, setData] = useState(loadCallSheet)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Storage can be blocked or full. The app still works without saving.
    }
  }, [data])

  function update(key, value) {
    setData((current) => ({ ...current, [key]: value }))
  }

  return {
    ...data,
    setShoot: (shoot) => update('shoot', shoot),
    setScenes: (scenes) => update('scenes', scenes),
    setCast: (cast) => update('cast', cast),
  }
}
  const [version, setVersion] = useState(0)

  function replaceAll(data, question) {
    const hasData = scenes.length || cast.length || Object.values(shoot).some(Boolean)
    if (hasData && !window.confirm(question)) return

    setShoot(data.shoot)
    setScenes(data.scenes)
    setCast(data.cast)
    setVersion(version + 1)
  }
  
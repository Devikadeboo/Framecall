import { isValidCallSheet } from './callSheetData'

const PREFIX = '#sheet='

export function createShareLink(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data))
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('')
  const encoded = btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')

  return `${window.location.origin}${window.location.pathname}${PREFIX}${encoded}`
}

export function readShareLink(hash) {
  if (!hash.startsWith(PREFIX)) return null

  try {
    const base64 = hash.slice(PREFIX.length).replaceAll('-', '+').replaceAll('_', '/')
    const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))
    const data = JSON.parse(new TextDecoder().decode(bytes))

    return isValidCallSheet(data) ? { data } : { error: true }
  } catch {
    return { error: true }
  }
}

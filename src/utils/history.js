import { storage } from './storage'

const HISTORY_KEY = 'history'
const MAX_HISTORY = 30

export function getHistory() {
  return storage.get(HISTORY_KEY, [])
}

export function addHistory(record) {
  const list = getHistory()
  list.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    timestamp: new Date().toISOString(),
    input: record.input,
    language: record.language || '',
    results: record.results,
    duration: record.duration
  })
  if (list.length > MAX_HISTORY) list.length = MAX_HISTORY
  storage.set(HISTORY_KEY, list)
  return list
}

export function removeHistory(id) {
  const list = getHistory().filter(r => r.id !== id)
  storage.set(HISTORY_KEY, list)
  return list
}

export function clearHistory() {
  storage.set(HISTORY_KEY, [])
}

export function getHistoryById(id) {
  return getHistory().find(r => r.id === id) || null
}

export function getHistoryCount() {
  return getHistory().length
}
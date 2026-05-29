const PREFIX = 'pipeline_'

export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key)
      return raw ? JSON.parse(raw) : fallback
    } catch {
      return fallback
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch (e) {
      console.warn('storage.set failed:', e)
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(PREFIX + key)
    } catch {}
  },

  clearAll() {
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX))
      keys.forEach(k => localStorage.removeItem(k))
    } catch {}
  }
}

export function persistInput(value) {
  storage.set('input', value)
}

export function loadInput() {
  return storage.get('input', '')
}

export function persistLanguage(value) {
  storage.set('language', value)
}

export function loadLanguage() {
  return storage.get('language', '')
}

export function persistConfigs(servicesMap) {
  try {
    const data = {}
    if (servicesMap) {
      Object.entries(servicesMap).forEach(([key, svc]) => {
        data[key] = svc.getConfig()
      })
    }
    storage.set('apiConfigs', data)
  } catch {}
}

export function loadConfigs() {
  return storage.get('apiConfigs', null)
}

export default storage
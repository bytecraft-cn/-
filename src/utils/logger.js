const LogLevel = {
  DEBUG: 'debug',
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error'
}

class Logger {
  constructor() {
    this.logs = []
    this.maxLogs = 500
    this.listeners = []
  }

  addListener(callback) {
    this.listeners.push(callback)
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback)
    }
  }

  _log(level, message, data = {}) {
    const entry = {
      id: Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      level,
      message,
      data
    }

    this.logs.push(entry)
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs)
    }

    this.listeners.forEach(callback => {
      try { callback(entry) } catch (err) { /* silent */ }
    })

    const consoleMethod = {
      [LogLevel.DEBUG]: 'debug',
      [LogLevel.INFO]: 'info',
      [LogLevel.WARN]: 'warn',
      [LogLevel.ERROR]: 'error'
    }[level] || 'log'

    if (console[consoleMethod]) {
      console[consoleMethod](`[Pipeline] ${message}`, data)
    }
  }

  debug(message, data) { this._log(LogLevel.DEBUG, message, data) }
  info(message, data) { this._log(LogLevel.INFO, message, data) }
  warn(message, data) { this._log(LogLevel.WARN, message, data) }
  error(message, data) { this._log(LogLevel.ERROR, message, data) }

  getLogs(filter = {}) {
    let filtered = [...this.logs]
    if (filter.level) {
      filtered = filtered.filter(l => l.level === filter.level)
    }
    if (filter.from) {
      filtered = filtered.filter(l => new Date(l.timestamp) >= new Date(filter.from))
    }
    if (filter.to) {
      filtered = filtered.filter(l => new Date(l.timestamp) <= new Date(filter.to))
    }
    if (filter.search) {
      const s = filter.search.toLowerCase()
      filtered = filtered.filter(l =>
        l.message.toLowerCase().includes(s) ||
        JSON.stringify(l.data).toLowerCase().includes(s)
      )
    }
    return filtered
  }

  clearLogs() {
    this.logs = []
  }

  getLogCount(filter = {}) {
    return this.getLogs(filter).length
  }

  exportLogs() {
    return JSON.stringify(this.logs, null, 2)
  }
}

export const logger = new Logger()
export default logger

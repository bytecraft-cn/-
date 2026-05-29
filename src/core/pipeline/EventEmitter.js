export class EventEmitter {
  constructor() {
    this._listeners = {}
  }

  on(event, callback) {
    if (!this._listeners[event]) {
      this._listeners[event] = []
    }
    this._listeners[event].push(callback)
    return () => this.off(event, callback)
  }

  off(event, callback) {
    if (!this._listeners[event]) return
    this._listeners[event] = this._listeners[event].filter(cb => cb !== callback)
  }

  emit(event, data) {
    if (!this._listeners[event]) return
    this._listeners[event].forEach(callback => {
      try {
        callback(data)
      } catch (err) {
        console.error(`EventEmitter error in ${event}:`, err)
      }
    })
  }

  removeAllListeners() {
    this._listeners = {}
  }
}

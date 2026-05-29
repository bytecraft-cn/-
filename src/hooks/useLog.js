import { useState, useEffect, useRef } from 'react'
import logger from '../utils/logger'

export function useLog() {
  const [logs, setLogs] = useState([])
  const [filter, setFilter] = useState({})
  const unsubscribeRef = useRef(null)

  useEffect(() => {
    unsubscribeRef.current = logger.addListener(() => {
      setLogs(logger.getLogs(filter))
    })
    setLogs(logger.getLogs(filter))
    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current()
      }
    }
  }, [filter])

  const setLogFilter = (newFilter) => {
    setFilter(prev => {
      const updated = { ...prev, ...newFilter }
      if (!newFilter.level) delete updated.level
      return updated
    })
  }

  const clearLogs = () => {
    logger.clearLogs()
    setLogs([])
  }

  const exportLogs = () => {
    const content = logger.exportLogs()
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pipeline-logs-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return {
    logs,
    filter,
    setLogFilter,
    clearLogs,
    exportLogs
  }
}

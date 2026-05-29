import React, { useRef, useEffect, useState, useMemo } from 'react'
import { IconSearch } from './Icons'

const LEVEL_COLORS = { debug: '#5e7191', info: '#58a6ff', warn: '#d2991d', error: '#f85149' }
const LEVEL_LABELS = { debug: 'DEBUG', info: 'INFO', warn: 'WARN', error: 'ERROR' }

function useLogFilter(logs, search, level) {
  return useMemo(() => {
    let filtered = [...logs]
    if (level) filtered = filtered.filter(l => l.level === level)
    if (search) {
      const s = search.toLowerCase()
      filtered = filtered.filter(l => l.message.toLowerCase().includes(s) || JSON.stringify(l.data).toLowerCase().includes(s))
    }
    return filtered
  }, [logs, search, level])
}

export default function LogPanel({ logs, filter, setLogFilter, clearLogs, exportLogs }) {
  const logEndRef = useRef(null)
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState(null)

  const activeLevel = filter.level || ''
  const filteredLogs = useLogFilter(logs, search, activeLevel)

  useEffect(() => { logEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [filteredLogs.length])

  const formatTime = (iso) => {
    const d = new Date(iso)
    return d.toLocaleTimeString('zh-CN', { hour12: false }) + '.' + String(d.getMilliseconds()).padStart(3, '0')
  }

  const levelCounts = useMemo(() => ({
    all: logs.length,
    error: logs.filter(l => l.level === 'error').length,
    warn: logs.filter(l => l.level === 'warn').length,
    info: logs.filter(l => l.level === 'info').length,
    debug: logs.filter(l => l.level === 'debug').length
  }), [logs])

  return (
    <div className="log-panel">
      <div className="log-header">
        <div className="log-left">
          <div className="log-search-wrap">
            <IconSearch size={14} className="log-search-icon" />
            <input className="log-search" type="text" placeholder="搜索日志..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="log-filters">
            <button className={`log-filter-btn ${!activeLevel ? 'active' : ''}`} onClick={() => setLogFilter({ level: undefined })}>全部</button>
            {Object.entries(LEVEL_LABELS).map(([level, label]) => (
              <button key={level} className={`log-filter-btn ${activeLevel === level ? 'active' : ''}`}
                onClick={() => setLogFilter({ level: activeLevel === level ? undefined : level })}
                style={{ color: activeLevel === level ? LEVEL_COLORS[level] : undefined }}>{label}</button>
            ))}
          </div>
          <span className="log-count">
            {filteredLogs.length}{activeLevel ? '' : `/ ${levelCounts.all}`}
            {levelCounts.error > 0 && !activeLevel && <span style={{ color: LEVEL_COLORS.error, marginLeft: 4 }}>{levelCounts.error} err</span>}
          </span>
        </div>
        <div className="log-actions">
          <button className="btn btn-small" onClick={clearLogs}>清空</button>
          <button className="btn btn-small" onClick={exportLogs}>导出</button>
        </div>
      </div>
      <div className="log-list">
        {filteredLogs.length === 0 ? (
          <div className="empty-state small"><span>{search ? '未搜索到匹配日志' : '暂无日志'}</span></div>
        ) : (
          filteredLogs.map(log => (
            <div key={log.id} className={`log-entry level-${log.level}`} onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}>
              <span className="log-time">{formatTime(log.timestamp)}</span>
              <span className="log-level" style={{ color: LEVEL_COLORS[log.level] }}>[{log.level.toUpperCase()}]</span>
              <span className="log-message">{log.message}</span>
              {Object.keys(log.data).length > 0 && (
                <span className="log-data">{expandedId === log.id ? JSON.stringify(log.data, null, 2) : JSON.stringify(log.data)}</span>
              )}
            </div>
          ))
        )}
        <div ref={logEndRef} />
      </div>
    </div>
  )
}

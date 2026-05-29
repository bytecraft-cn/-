import React, { useState, useEffect } from 'react'
import { getHistory, removeHistory, clearHistory } from '../utils/history'
import { IconHistory, IconTrash, IconCheck, IconClock } from './Icons'

function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }) +
    ' ' + d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

function truncate(str, max = 60) {
  if (!str) return '(无描述)'
  return str.length > max ? str.slice(0, max) + '…' : str
}

export default function HistoryPanel({ onRestore }) {
  const [history, setHistory] = useState([])
  const [expanded, setExpanded] = useState(null)

  useEffect(() => { setHistory(getHistory()) }, [])

  const handleDelete = (id) => {
    const updated = removeHistory(id)
    setHistory(updated)
    if (expanded === id) setExpanded(null)
  }

  const handleClearAll = () => {
    clearHistory()
    setHistory([])
    setExpanded(null)
  }

  const handleRestore = (record) => {
    onRestore(record)
  }

  if (history.length === 0) {
    return (
      <div className="history-panel">
        <div className="empty-state small">
          <IconHistory size={40} className="empty-svg-icon" />
          <span>暂无历史记录</span>
          <p style={{ fontSize: '0.74rem', color: 'var(--text-tertiary)', marginTop: 4 }}>完成一次流水线处理后自动保存</p>
        </div>
      </div>
    )
  }

  return (
    <div className="history-panel">
      <div className="history-header">
        <h3 className="history-title">历史记录 <span className="history-count">{history.length}</span></h3>
        <button className="btn btn-small" onClick={handleClearAll}>
          <IconTrash size={12} /> 清空全部
        </button>
      </div>
      <div className="history-list">
        {history.map(record => (
          <div key={record.id} className={`history-item ${expanded === record.id ? 'expanded' : ''}`}>
            <div className="history-item-header" onClick={() => setExpanded(expanded === record.id ? null : record.id)}>
              <div className="history-item-info">
                <span className="history-item-input">{truncate(record.input)}</span>
                <span className="history-item-meta">
                  <IconClock size={11} /> {formatDate(record.timestamp)}
                  {record.duration && <> · {(record.duration / 1000).toFixed(1)}s</>}
                  {record.language && <> · {record.language.split('/')[0]}</>}
                </span>
              </div>
              <div className="history-item-actions">
                <button className="btn btn-small" onClick={(e) => { e.stopPropagation(); handleRestore(record) }} title="恢复此记录">
                  <IconCheck size={12} /> 恢复
                </button>
                <button className="btn btn-small" onClick={(e) => { e.stopPropagation(); handleDelete(record.id) }} title="删除此记录">
                  <IconTrash size={12} />
                </button>
              </div>
            </div>
            {expanded === record.id && record.results && (
              <div className="history-item-body">
                <div className="history-code-row">
                  <div className="history-code-col">
                    <div className="history-code-label">优化提示词</div>
                    <pre className="history-code-preview">{truncate(record.results.optimizedPrompt, 200)}</pre>
                  </div>
                  <div className="history-code-col">
                    <div className="history-code-label">生成代码</div>
                    <pre className="history-code-preview">{truncate(record.results.generatedCode, 200)}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
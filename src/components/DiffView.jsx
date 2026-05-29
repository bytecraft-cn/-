import React, { useState } from 'react'
import { IconLayout } from './Icons'

function DiffLine({ left, right, index }) {
  const isDiff = left !== right
  return (
    <tr className={`diff-row ${isDiff ? 'diff-changed' : ''}`}>
      <td className="diff-line-num">{index + 1}</td>
      <td className={`diff-line-left ${isDiff ? 'highlight' : ''}`}>
        <pre className="diff-line-content">{left || '\u00A0'}</pre>
      </td>
      <td className="diff-line-num">{index + 1}</td>
      <td className={`diff-line-right ${isDiff ? 'highlight' : ''}`}>
        <pre className="diff-line-content">{right || '\u00A0'}</pre>
      </td>
    </tr>
  )
}

function computeDiff(left, right) {
  const leftLines = (left || '').split('\n')
  const rightLines = (right || '').split('\n')
  const maxLen = Math.max(leftLines.length, rightLines.length)
  const rows = []
  for (let i = 0; i < maxLen; i++) {
    rows.push({ left: leftLines[i] || '', right: rightLines[i] || '', index: i })
  }
  return rows
}

export default function DiffView({ results }) {
  const [showUnchanged, setShowUnchanged] = useState(true)

  if (!results || (!results.generatedCode && !results.debuggedCode)) {
    return (
      <div className="diff-panel">
        <div className="empty-state small">
          <IconLayout size={40} className="empty-svg-icon" />
          <span>暂无对比数据</span>
          <p style={{ fontSize: '0.74rem', color: 'var(--text-tertiary)', marginTop: 4 }}>需要先生成代码并完成调试阶段</p>
        </div>
      </div>
    )
  }

  const rows = computeDiff(results.generatedCode, results.debuggedCode || results.generatedCode)
  const changedCount = rows.filter(r => r.left !== r.right).length
  const displayRows = showUnchanged ? rows : rows.filter(r => r.left !== r.right)

  return (
    <div className="diff-panel">
      <div className="diff-header">
        <div className="diff-header-left">
          <h3 className="diff-title">代码对比</h3>
          <span className="diff-badge">{changedCount} 处变更</span>
        </div>
        <div className="diff-header-right">
          <label className="diff-toggle-label">
            <input type="checkbox" checked={showUnchanged} onChange={(e) => setShowUnchanged(e.target.checked)} />
            显示未变更行
          </label>
        </div>
      </div>
      <div className="diff-columns-header">
        <div className="diff-col-header left">原始代码</div>
        <div className="diff-col-header right">调试后代码</div>
      </div>
      <div className="diff-scroll">
        <table className="diff-table">
          <tbody>
            {displayRows.map((row, i) => (
              <DiffLine key={i} left={row.left} right={row.right} index={row.index} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
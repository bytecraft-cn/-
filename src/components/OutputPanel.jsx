import React, { useState, useCallback, useMemo } from 'react'
import { IconCode, IconWrench, IconSparkles, IconFileTree, IconInfo, IconCopy, IconDownload, IconFullscreen, IconClock, IconZip, IconBarChart, IconCheck } from './Icons'

const TAB_LIST = [
  { id: 'code',      label: '生成代码',   IconComp: IconCode, getData: (r) => r?.generatedCode },
  { id: 'debugged',  label: '调试后代码', IconComp: IconWrench, getData: (r) => r?.debuggedCode },
  { id: 'diff',      label: '代码对比',   IconComp: IconBarChart, getData: (r) => r, diff: true },
  { id: 'optimized', label: '优化提示词', IconComp: IconSparkles, getData: (r) => r?.optimizedPrompt },
  { id: 'structure', label: '项目文件树', IconComp: IconFileTree, getData: (r) => r?.projectStructure },
  { id: 'readme',    label: 'Readme预览', IconComp: IconInfo, getData: (r) => r?.readmeContent, md: true }
]

function formatLines(text) {
  if (!text) return null
  return text.split('\n').map((line, i) => (
    <span key={i} className="code-line">{line || '\u00A0'}</span>
  ))
}

function parseMarkdown(text) {
  if (!text) return null
  return text.split('\n').map((line, i) => {
    if (/^### /.test(line)) return <h4 key={i} className="md-h4">{line.replace(/^### /, '')}</h4>
    if (/^## /.test(line)) return <h3 key={i} className="md-h3">{line.replace(/^## /, '')}</h3>
    if (/^# /.test(line)) return <h2 key={i} className="md-h2">{line.replace(/^# /, '')}</h2>
    if (/^- /.test(line)) return <li key={i} className="md-li">{line.replace(/^- /, '')}</li>
    if (/^```/.test(line)) return <div key={i} className="md-block-hint">```</div>
    if (/^\*\*.*\*\*$/.test(line.trim())) return <p key={i} className="md-bold">{line.trim().replace(/\*\*/g, '')}</p>
    if (line.trim() === '') return <div key={i} className="md-spacer" />
    return <p key={i} className="md-p">{line}</p>
  })
}

function codeStats(text) {
  if (!text) return { lines: 0, chars: 0, codeLines: 0 }
  const lines = text.split('\n')
  const codeLines = lines.filter(l => l.trim() && !l.trim().startsWith('//') && !l.trim().startsWith('#')).length
  return { lines: lines.length, chars: text.length, codeLines }
}

function downloadAsZip(results) {
  const files = []
  if (results.generatedCode) {
    files.push({ name: 'generated_code.txt', content: results.generatedCode })
  }
  if (results.debuggedCode) {
    files.push({ name: 'debugged_code.txt', content: results.debuggedCode })
  }
  if (results.projectStructure) {
    files.push({ name: 'project_structure.md', content: results.projectStructure })
  }
  if (results.readmeContent) {
    files.push({ name: 'README.md', content: results.readmeContent })
  }
  if (results.optimizedPrompt) {
    files.push({ name: 'optimized_prompt.txt', content: results.optimizedPrompt })
  }

  const manifest = {
    originalInput: results.originalInput,
    generatedAt: new Date().toISOString(),
    duration: results.duration,
    fileCount: files.length
  }
  files.push({ name: 'pipeline_info.json', content: JSON.stringify(manifest, null, 2) })

  const blob = new Blob(
    [files.map(f => `--- ${f.name} ---\n${f.content}\n\n`).join('')],
    { type: 'application/octet-stream' }
  )
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `pipeline-project-${Date.now()}.txt`
  a.click()
  URL.revokeObjectURL(url)
}

export default function OutputPanel({ results }) {
  const [activeTab, setActiveTab] = useState('code')
  const [copied, setCopied] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)

  const currentTab = TAB_LIST.find(t => t.id === activeTab) || TAB_LIST[0]
  const currentData = currentTab.getData(results)

  const stats = useMemo(() => ({
    code: codeStats(results?.generatedCode),
    debugged: codeStats(results?.debuggedCode)
  }), [results])

  const handleCopy = useCallback(() => {
    if (!currentData || currentTab.diff) return
    const text = typeof currentData === 'string' ? currentData : ''
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }, [currentData, currentTab])

  const handleDownload = useCallback(() => {
    if (!currentData || currentTab.diff) return
    const text = typeof currentData === 'string' ? currentData : ''
    const ext = currentTab.md ? '.md' : currentTab.id === 'structure' ? '.md' : '.txt'
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pipeline-${activeTab}-${Date.now()}${ext}`
    a.click()
    URL.revokeObjectURL(url)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2000)
  }, [currentData, activeTab, currentTab])

  const handleDownloadZip = useCallback(() => {
    if (!results) return
    downloadAsZip(results)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2000)
  }, [results])

  if (!results) {
    return (
      <div className="output-panel empty">
        <div className="empty-state">
          <IconFileTree size={48} className="empty-svg-icon" />
          <h3>暂无产出</h3>
          <p>在输入面板中描述需求并启动AI流水线，完成后将在下方呈现四阶段处理产物</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`output-panel ${fullscreen ? 'fullscreen' : ''}`}>
      <div className="output-header">
        <div className="output-tabs">
          {TAB_LIST.map(tab => {
            const TabIcon = tab.IconComp
            return (
              <button key={tab.id} className={`output-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
                <TabIcon size={14} /> {tab.label}
              </button>
            )
          })}
        </div>
        <div className="output-actions">
          <span className="output-duration"><IconClock size={13} /> {(results.duration / 1000).toFixed(1)}s</span>
          {!currentTab.diff && (
            <>
              <button className="btn btn-small" onClick={handleCopy}><IconCopy size={13} /> {copied ? '已复制' : '复制'}</button>
              <button className="btn btn-small" onClick={handleDownload}><IconDownload size={13} /> {downloaded ? '已下载' : '下载'}</button>
            </>
          )}
          <button className="btn btn-small btn-zip" onClick={handleDownloadZip} title="一键下载全部文件">
            <IconZip size={13} /> 打包下载
          </button>
          <button className="btn btn-small" onClick={() => setFullscreen(!fullscreen)} title={fullscreen ? '退出全屏' : '全屏查看'}>
            <IconFullscreen size={13} />
          </button>
        </div>
      </div>

      {activeTab === 'diff' ? (
        <div className="output-content diff-inline" style={fullscreen ? { maxHeight: 'calc(100vh - 160px)' } : {}}>
          <DiffInlineView generated={results.generatedCode || ''} debugged={results.debuggedCode || ''} />
        </div>
      ) : (
        <>
          {(activeTab === 'code' || activeTab === 'debugged') && currentData && (
            <div className="code-stats-bar">
              <span className="stat-item"><IconBarChart size={12} /> {activeTab === 'code' ? stats.code.lines : stats.debugged.lines} 行</span>
              <span className="stat-item">{activeTab === 'code' ? stats.code.chars : stats.debugged.chars} 字符</span>
              <span className="stat-item">{activeTab === 'code' ? stats.code.codeLines : stats.debugged.codeLines} 有效代码行</span>
              {activeTab === 'debugged' && results.generatedCode && (
                <span className="stat-item stat-diff-badge">
                  变更 {Math.abs(stats.debugged.lines - stats.code.lines)} 行
                </span>
              )}
            </div>
          )}
          <div className="output-content" style={fullscreen ? { maxHeight: 'calc(100vh - 160px)' } : {}}>
            {currentData ? (
              currentTab.md ? (
                <div className="md-preview">{parseMarkdown(currentData)}</div>
              ) : (
                activeTab === 'code' || activeTab === 'debugged' ? (
                  <pre className="code-block">{formatLines(currentData)}</pre>
                ) : (
                  <pre className="code-block-plain">{currentData}</pre>
                )
              )
            ) : (
              <div className="empty-state small"><span>暂无「{currentTab.label}」内容</span></div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

function DiffInlineView({ generated, debugged }) {
  const [showUnchanged, setShowUnchanged] = useState(false)

  const rows = useMemo(() => {
    const left = (generated || '').split('\n')
    const right = (debugged || '').split('\n')
    const max = Math.max(left.length, right.length)
    const result = []
    for (let i = 0; i < max; i++) {
      result.push({
        index: i,
        left: left[i] || '',
        right: right[i] || '',
        changed: (left[i] || '') !== (right[i] || '')
      })
    }
    return result
  }, [generated, debugged])

  const displayRows = showUnchanged ? rows : rows.filter(r => r.changed)
  const changedCount = rows.filter(r => r.changed).length

  return (
    <div className="diff-inline-container">
      <div className="diff-inline-header">
        <span className="diff-inline-count">{changedCount} 处变更</span>
        <label className="diff-toggle-label">
          <input type="checkbox" checked={showUnchanged} onChange={(e) => setShowUnchanged(e.target.checked)} />
          显示未变更行
        </label>
      </div>
      <div className="diff-inline-scroll">
        <table className="diff-table">
          <tbody>
            {displayRows.map((r, i) => (
              <tr key={i} className={`diff-row ${r.changed ? 'diff-changed' : ''}`}>
                <td className="diff-line-num">{r.index + 1}</td>
                <td className={`diff-line-left ${r.changed ? 'highlight' : ''}`}>
                  <pre className="diff-line-content">{r.left || '\u00A0'}</pre>
                </td>
                <td className="diff-line-num">{r.index + 1}</td>
                <td className={`diff-line-right ${r.changed ? 'highlight' : ''}`}>
                  <pre className="diff-line-content">{r.right || '\u00A0'}</pre>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
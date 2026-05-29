import React, { useState, useCallback, useEffect, useRef } from 'react'
import { usePipeline } from './hooks/usePipeline'
import { useLog } from './hooks/useLog'
import { PipelineStage } from './core/pipeline/PipelineContext'
import { getConfiguredCount, aiServices } from './services/AIServiceFactory'
import { loadConfigs } from './utils/storage'
import { IconCheck, IconX, IconInfo } from './components/Icons'
import Header from './components/Header'
import InputPanel from './components/InputPanel'
import PipelinePanel from './components/PipelinePanel'
import OutputPanel from './components/OutputPanel'
import LogPanel from './components/LogPanel'
import HistoryPanel from './components/HistoryPanel'
import SettingsPanel from './components/SettingsPanel'
import ShortcutsPanel from './components/ShortcutsPanel'
import ErrorBoundary from './components/ErrorBoundary'

function useToast() {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)
  const addToast = useCallback((msg, type = 'info', duration = 3500) => {
    const id = ++idRef.current
    setToasts(prev => [...prev, { id, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
  }, [])
  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), [])
  return { toasts, addToast, removeToast }
}

function ToastIcon({ type }) {
  if (type === 'success') return <IconCheck size={18} />
  if (type === 'error') return <IconX size={18} />
  return <IconInfo size={18} />
}

const ALL_TABS = [
  { id: 'output',   label: '产出' },
  { id: 'pipeline', label: '流水' },
  { id: 'history',  label: '历史' },
  { id: 'logs',     label: '日志' }
]

function App() {
  const [activeTab, setActiveTab] = useState('output')
  const [showSettings, setShowSettings] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [apiConfigured, setApiConfigured] = useState(0)
  const pipeline = usePipeline()
  const log = useLog()
  const { toasts, addToast, removeToast } = useToast()
  const hasStarted = pipeline.isRunning || !!pipeline.results

  useEffect(() => {
    const saved = loadConfigs()
    if (saved) {
      Object.entries(saved).forEach(([key, cfg]) => {
        if (cfg.apiKey) {
          aiServices[key]?.configure({
            apiKey: cfg.apiKey,
            baseURL: cfg.baseURL || '',
            provider: cfg.provider || 'openai'
          })
        }
      })
    }
    setApiConfigured(getConfiguredCount())
  }, [])

  useEffect(() => {
    if (pipeline.error) addToast(pipeline.error, 'error', 5000)
  }, [pipeline.error, addToast])

  useEffect(() => {
    if (pipeline.results) addToast('流水线处理完成，请查看输出结果', 'success', 4000)
  }, [pipeline.results, addToast])

  useEffect(() => {
    const handler = (e) => {
      if (showSettings || showShortcuts) return
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault()
        setShowShortcuts(true)
        return
      }
      if (e.key === 'k' && e.ctrlKey) {
        e.preventDefault()
        setShowSettings(true)
        return
      }
      if (e.key === 'h' && e.ctrlKey) {
        e.preventDefault()
        setActiveTab('history')
        return
      }
      if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault()
        setActiveTab('logs')
        return
      }
      if (e.key === '1' && e.ctrlKey) {
        e.preventDefault()
        setActiveTab('output')
        return
      }
      if (e.key === '2' && e.ctrlKey) {
        e.preventDefault()
        setActiveTab('pipeline')
        return
      }
      if (e.key === '3' && e.ctrlKey) {
        e.preventDefault()
        setActiveTab('history')
        return
      }
      if (e.key === '4' && e.ctrlKey) {
        e.preventDefault()
        setActiveTab('logs')
        return
      }
      if (e.key === 'Escape') {
        if (showSettings) setShowSettings(false)
        else if (showShortcuts) setShowShortcuts(false)
        else if (pipeline.isRunning) pipeline.abort()
        return
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [showSettings, showShortcuts, pipeline])

  return (
    <ErrorBoundary>
      <div className="app">
        <Header
          onSettingsClick={() => setShowSettings(true)}
          onShortcutsClick={() => setShowShortcuts(true)}
          configuredCount={apiConfigured}
        />
        <main className="app-main">
          {!hasStarted && (
            <div className="welcome-section">
              <div className="welcome-icon">
                <svg viewBox="0 0 80 80" width="64" height="64" fill="none">
                  <defs>
                    <linearGradient id="welcomeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#58a6ff" />
                      <stop offset="50%" stopColor="#bc8cff" />
                      <stop offset="100%" stopColor="#39d2c0" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="76" height="76" rx="18" stroke="url(#welcomeGrad)" strokeWidth="3" />
                  <circle cx="20" cy="40" r="8" stroke="#58a6ff" strokeWidth="2.5" fill="rgba(88,166,255,0.1)" />
                  <circle cx="40" cy="40" r="8" stroke="#bc8cff" strokeWidth="2.5" fill="rgba(188,140,255,0.1)" />
                  <circle cx="60" cy="40" r="8" stroke="#39d2c0" strokeWidth="2.5" fill="rgba(57,210,192,0.1)" />
                  <line x1="28" y1="40" x2="32" y2="40" stroke="#58a6ff" strokeWidth="2.5" opacity="0.7" />
                  <line x1="48" y1="40" x2="52" y2="40" stroke="#bc8cff" strokeWidth="2.5" opacity="0.7" />
                  <text x="20" y="43" textAnchor="middle" fill="#58a6ff" fontSize="8" fontWeight="700">1</text>
                  <text x="40" y="43" textAnchor="middle" fill="#bc8cff" fontSize="8" fontWeight="700">2</text>
                  <text x="60" y="43" textAnchor="middle" fill="#39d2c0" fontSize="8" fontWeight="700">3</text>
                  <path d="M16,32 Q20,23 28,27" stroke="#58a6ff" strokeWidth="1.5" opacity="0.4" fill="none" />
                  <path d="M36,32 Q40,23 48,27" stroke="#bc8cff" strokeWidth="1.5" opacity="0.4" fill="none" />
                  <path d="M56,32 Q60,23 68,27" stroke="#39d2c0" strokeWidth="1.5" opacity="0.4" fill="none" />
                  <path d="M12,55 L18,49 L24,53 L30,47 L36,51 L44,43" stroke="url(#welcomeGrad)" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
              </div>
              <h2 className="welcome-title">AI流水线编程</h2>
              <p className="welcome-desc">
                输入需求 → 智能优化 → 代码生成 → Bug修复 → 项目交付<br />
                四个专业AI模型串联协作，全自动完成
              </p>
              <p className="welcome-extra">按 <kbd className="kbd-inline">?</kbd> 查看所有快捷键</p>
            </div>
          )}

          <InputPanel
            onExecute={pipeline.execute}
            onAbort={pipeline.abort}
            onReset={pipeline.reset}
            isRunning={pipeline.isRunning}
            error={pipeline.error}
            initialInput={pipeline.lastInput}
            initialLanguage={pipeline.lastLanguage}
          />

          {(pipeline.isRunning || pipeline.context.currentStage === PipelineStage.COMPLETED) && (
            <PipelinePanel
              progress={pipeline.progress}
              currentStage={pipeline.currentStage}
              context={pipeline.context}
            />
          )}

          <div className="tab-nav">
            {ALL_TABS.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-label">{tab.label}</span>
                {tab.id === 'history' && <span className="tab-badge" style={{ background: 'var(--accent-purple)' }}>新</span>}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'output' && <OutputPanel results={pipeline.results} />}
            {activeTab === 'pipeline' && (
              <PipelinePanel progress={pipeline.progress} currentStage={pipeline.currentStage} context={pipeline.context} />
            )}
            {activeTab === 'history' && <HistoryPanel onRestore={pipeline.restoreHistory} />}
            {activeTab === 'logs' && (
              <LogPanel logs={log.logs} filter={log.filter} setLogFilter={log.setLogFilter} clearLogs={log.clearLogs} exportLogs={log.exportLogs} />
            )}
          </div>
        </main>

        {showSettings && (
          <SettingsPanel onClose={() => { setShowSettings(false); setApiConfigured(getConfiguredCount()) }} />
        )}
        {showShortcuts && (
          <ShortcutsPanel onClose={() => setShowShortcuts(false)} />
        )}

        <div className="toast-container">
          {toasts.map(t => (
            <div key={t.id} className={`toast ${t.type}`}>
              <span className="toast-icon"><ToastIcon type={t.type} /></span>
              <span className="toast-msg">{t.msg}</span>
              <button className="toast-close" onClick={() => removeToast(t.id)}>✕</button>
            </div>
          ))}
        </div>
      </div>
    </ErrorBoundary>
  )
}

export default App
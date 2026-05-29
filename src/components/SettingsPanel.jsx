import React, { useState, useCallback, useEffect } from 'react'
import { aiServices, DEFAULT_PROVIDERS, STAGE_KEYS } from '../services/AIServiceFactory'
import API_CONFIG from '../config/api.config'
import { persistConfigs } from '../utils/storage'
import { IconSparkles, IconCode, IconBug, IconPackage, IconLink, IconSave, IconEye, IconEyeOff, IconInfo } from './Icons'

const STAGE_LABELS = {
  promptOptimizer:  { label: '① 提示词优化', IconComp: IconSparkles, desc: '第1模型 — 需求结构化处理' },
  codeGenerator:    { label: '② 代码生成',   IconComp: IconCode, desc: '第2模型 — 智能代码编写' },
  codeDebugger:     { label: '③ 代码调试',   IconComp: IconBug, desc: '第3模型 — Bug检测修复' },
  projectOrganizer: { label: '④ 项目整理',   IconComp: IconPackage, desc: '第4模型 — 文件结构生成' }
}

const SETTINGS_TABS = [
  { id: 'api', label: 'API配置' },
  { id: 'about', label: '关于' }
]

function ProviderRow({ stageKey }) {
  const service = aiServices[stageKey]
  const info = STAGE_LABELS[stageKey]
  const modelConfig = API_CONFIG.models[stageKey]
  const StageIcon = info.IconComp

  const [apiKey, setApiKey] = useState('')
  const [baseURL, setBaseURL] = useState('')
  const [provider, setProvider] = useState('openai')
  const [modelName, setModelName] = useState(modelConfig.name)
  const [showKey, setShowKey] = useState(false)
  const [testResult, setTestResult] = useState(null)
  const [testing, setTesting] = useState(false)

  useEffect(() => {
    const cfg = service.getConfig()
    if (cfg.hasApiKey) setApiKey('••••••••••••••••')
  }, [service])

  const handleSave = useCallback(() => {
    if (apiKey && apiKey !== '••••••••••••••••') {
      service.configure({ apiKey, baseURL, provider })
    } else {
      service.configure({ baseURL, provider })
    }
    const orig = API_CONFIG.models[stageKey]
    if (modelName !== orig.name) {
      API_CONFIG.models[stageKey] = { ...orig, name: modelName }
    }
    persistConfigs(aiServices)
    setApiKey('••••••••••••••••')
    setTestResult('saved')
    setTimeout(() => setTestResult(null), 2000)
  }, [apiKey, baseURL, provider, modelName, service, stageKey])

  const handleTest = useCallback(async () => {
    let effectiveKey = apiKey
    if (effectiveKey === '••••••••••••••••') effectiveKey = service._apiKey
    if (!effectiveKey?.trim()) { setTestResult('fail'); return }
    setTesting(true)
    setTestResult(null)
    service.configure({ apiKey: effectiveKey, baseURL, provider })
    try {
      const ok = await service.testConnection()
      setTestResult(ok ? 'success' : 'fail')
    } catch { setTestResult('fail') }
    finally { setTesting(false) }
  }, [apiKey, baseURL, provider, service])

  const needsBaseURL = provider === 'azure' || provider === 'custom'
  const isSaved = testResult === 'saved'
  const isConnected = service._apiKey && testResult === 'success'

  return (
    <div className="provider-card">
      <div className="provider-card-header">
        <span className="provider-card-icon"><StageIcon size={20} /></span>
        <div className="provider-card-title-wrap">
          <span className="provider-card-title">{info.label}</span>
          <span className="provider-card-desc">{info.desc}</span>
        </div>
        <div className={`provider-card-status ${isConnected ? 'online' : isSaved ? 'saved' : ''}`}>
          {isConnected ? '✓ 联通' : isSaved ? '✓ 已存' : '○ 待配'}
        </div>
      </div>
      <div className="provider-card-body">
        <div className="provider-row">
          <div className="form-group form-group-inline">
            <label>服务商</label>
            <select value={provider} onChange={(e) => setProvider(e.target.value)}>
              {Object.entries(DEFAULT_PROVIDERS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <div className="form-group form-group-inline">
            <label>模型名称</label>
            <input type="text" value={modelName} onChange={(e) => setModelName(e.target.value)} placeholder="gpt-4" className="model-input" />
          </div>
        </div>
        <div className="form-group">
          <label>API 密钥</label>
          <div className="password-input">
            <input type={showKey ? 'text' : 'password'} value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              onFocus={() => { if (apiKey === '••••••••••••••••') setApiKey('') }}
              placeholder="sk-proj-..." />
            <button type="button" className="toggle-visibility" onClick={() => setShowKey(!showKey)}>
              {showKey ? <IconEyeOff size={16} /> : <IconEye size={16} />}
            </button>
          </div>
          {apiKey === '••••••••••••••••' && <span className="provider-hint">点击输入框可重新编辑密钥</span>}
        </div>
        {needsBaseURL && (
          <div className="form-group">
            <label>API 端点地址</label>
            <input type="text" value={baseURL} onChange={(e) => setBaseURL(e.target.value)} placeholder="https://api.example.com/v1" />
          </div>
        )}
        <div className="provider-actions">
          <button className="btn btn-small" onClick={handleTest} disabled={testing || !apiKey}>
            <IconLink size={13} /> {testing ? '测试中...' : '连通测试'}
          </button>
          {testResult === 'success' && <span className="test-result success">✓ 连接成功</span>}
          {testResult === 'fail' && <span className="test-result fail">✕ 连接失败</span>}
          {testResult === 'saved' && <span className="test-result success">✓ 配置已保存</span>}
          <div style={{ marginLeft: 'auto' }}>
            <button className="btn btn-small btn-save-chip" onClick={handleSave}>
              <IconSave size={13} /> 保存
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function AboutSection() {
  return (
    <div className="settings-section">
      <h4>关于 流水线编程</h4>
      <div style={{ padding: '8px 0', lineHeight: 1.8, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
        <p><strong>版本：</strong>v1.0.0</p>
        <p><strong>技术栈：</strong>React + Vite</p>
        <p><strong>架构：</strong>四模型 × 独立API提供商串联流水线</p>
        <p style={{ marginTop: 8 }}>流水线编程是一款创新的AI辅助编程工具。四个模型可各自接入不同的API提供商，实现灵活的多供应商智能协作。</p>
      </div>
    </div>
  )
}

export default function SettingsPanel({ onClose }) {
  const [activeSettingsTab, setActiveSettingsTab] = useState('api')
  const handleOverlayClick = (e) => { if (e.target === e.currentTarget) onClose() }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal settings-modal settings-modal-wide">
        <div className="modal-header">
          <h3>系统设置 — 四模型独立配置</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="settings-tabs">
          {SETTINGS_TABS.map(tab => (
            <button key={tab.id} className={`settings-tab ${activeSettingsTab === tab.id ? 'active' : ''}`} onClick={() => setActiveSettingsTab(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>
        <div className="modal-body">
          {activeSettingsTab === 'api' && (
            <div className="settings-section">
              <h4>四个模型各自配置独立API提供商</h4>
              <p className="settings-section-desc">每个模型可以指定不同的服务商、API密钥和端点地址，互不干扰。</p>
              <div className="provider-list">
                {STAGE_KEYS.map(key => <ProviderRow key={key} stageKey={key} />)}
              </div>
            </div>
          )}
          {activeSettingsTab === 'about' && <AboutSection />}
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>完成</button>
        </div>
      </div>
    </div>
  )
}

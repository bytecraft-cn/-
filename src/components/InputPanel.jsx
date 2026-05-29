import React, { useState, useCallback, useEffect } from 'react'
import { IconPlay, IconStop, IconReset } from './Icons'
import { persistInput, loadInput, persistLanguage, loadLanguage } from '../utils/storage'

const TEMPLATES = [
  { label: 'React应用', value: '使用React创建一个Web应用，要求：1) 组件化设计 2) 状态管理使用React Hooks 3) 响应式布局' },
  { label: 'Python爬虫', value: '使用Python开发一个网页爬虫，要求：1) 支持多页抓取 2) 数据存储到JSON 3) 包含反爬绕过策略' },
  { label: 'RESTful API', value: '设计并实现一个RESTful API服务，要求：1) 完整的CRUD操作 2) 认证授权机制 3) 请求验证与错误处理' },
  { label: '工具脚本', value: '编写一个实用工具脚本，要求：1) 命令行参数支持 2) 清晰的交互操作 3) 完善的错误处理' },
  { label: '数据处理', value: '开发一个数据处理模块，要求：1) 支持CSV/JSON输入 2) 数据清洗与转换 3) 统计分析与可视化' },
  { label: '全栈项目', value: '开发一个全栈Web项目，要求：1) 前后端分离架构 2) 数据库设计与ORM 3) 部署配置方案' }
]

const LANGUAGES = [
  { value: '', label: '自动检测' },
  { value: 'JavaScript/TypeScript', label: 'JS/TS' },
  { value: 'Python', label: 'Python' },
  { value: 'Java', label: 'Java' },
  { value: 'Go', label: 'Go' },
  { value: 'Rust', label: 'Rust' },
  { value: 'C/C++', label: 'C/C++' }
]

export default function InputPanel({ onExecute, onAbort, onReset, isRunning, error, initialInput, initialLanguage }) {
  const [input, setInput] = useState('')
  const [language, setLanguage] = useState('')
  const [activeTemplate, setActiveTemplate] = useState(null)
  const MAX_CHARS = 3000
  const loaded = React.useRef(false)

  useEffect(() => {
    if (!loaded.current) {
      const savedInput = initialInput || loadInput()
      const savedLanguage = initialLanguage || loadLanguage()
      if (savedInput) setInput(savedInput)
      if (savedLanguage) setLanguage(savedLanguage)
      loaded.current = true
    }
  }, [initialInput, initialLanguage])

  useEffect(() => {
    if (input) persistInput(input)
  }, [input])

  useEffect(() => {
    persistLanguage(language)
  }, [language])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    let finalInput = input
    if (language) finalInput = `使用${language}语言。\n${finalInput}`
    onExecute(finalInput, language)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleTemplate = useCallback((template) => {
    if (activeTemplate === template.label) {
      setActiveTemplate(null)
      setInput('')
      return
    }
    setActiveTemplate(template.label)
    setInput(template.value)
  }, [activeTemplate])

  const charCount = input.length
  const charWarn = charCount > MAX_CHARS * 0.85

  return (
    <div className="input-panel">
      <form onSubmit={handleSubmit}>
        <div className="input-header">
          <div className="input-label-row">
            <label className="input-label">描述您的编程需求</label>
            <select className="input-select" value={language} onChange={(e) => setLanguage(e.target.value)} disabled={isRunning}>
              {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
          <div className="input-right">
            <span className={`char-count ${charWarn ? 'warn' : ''}`}>{charCount}/{MAX_CHARS}</span>
            <span className="input-hint">Ctrl+Enter</span>
          </div>
        </div>
        <div className="template-chips">
          {TEMPLATES.map(tpl => (
            <button key={tpl.label} type="button" className={`template-chip ${activeTemplate === tpl.label ? 'active' : ''}`} onClick={() => handleTemplate(tpl)} disabled={isRunning} tabIndex={-1}>
              {tpl.label}
            </button>
          ))}
        </div>
        <div className="input-textarea-wrap">
          <textarea
            className="input-textarea"
            placeholder={`请详细描述您的功能需求、技术偏好和约束条件……\n\n示例：使用 React + TypeScript 开发一个支持拖拽排序的任务看板，需要包含以下功能：\n- 创建/编辑/删除任务卡片\n- 支持按状态分类（待办/进行中/已完成）\n- 拖拽卡片在不同状态列之间移动\n- 数据持久化到 localStorage\n- 响应式设计适配移动端`}
            value={input}
            onChange={(e) => { if (e.target.value.length <= MAX_CHARS) { setInput(e.target.value); if (activeTemplate) setActiveTemplate(null) } }}
            onKeyDown={handleKeyDown}
            disabled={isRunning}
            rows={6}
            maxLength={MAX_CHARS}
          />
        </div>
        {error && <div className="input-error">{error}</div>}
        <div className="input-actions">
          {!isRunning ? (
            <>
              <button type="submit" className="btn btn-primary" disabled={!input.trim()}>
                <IconPlay size={16} /> 启动流水线
              </button>
              <button type="button" className="btn btn-secondary" onClick={onReset} disabled={!input}>
                <IconReset size={16} /> 重置
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-danger" onClick={onAbort}>
              <IconStop size={16} /> 停止流水线
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
import React from 'react'
import { IconSettings, IconKeyboard } from './Icons'

export default function Header({ onSettingsClick, onShortcutsClick, configuredCount }) {
  const stages = [
    { key: 'po',  label: '优化', color: '#58a6ff' },
    { key: 'cg',  label: '生成', color: '#bc8cff' },
    { key: 'cd',  label: '调试', color: '#39d2c0' },
    { key: 'pjo', label: '整理', color: '#3fb950' }
  ]

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon-wrap">
            <div className="logo-glow" />
            <svg className="logo-icon" viewBox="0 0 48 48" width="44" height="44">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#58a6ff" />
                  <stop offset="50%" stopColor="#bc8cff" />
                  <stop offset="100%" stopColor="#39d2c0" />
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="42" height="42" rx="10" fill="none" stroke="url(#logoGrad)" strokeWidth="2.5" />
              <circle cx="14" cy="24" r="5" stroke="#58a6ff" strokeWidth="2" fill="rgba(88,166,255,0.12)" />
              <circle cx="24" cy="24" r="5" stroke="#bc8cff" strokeWidth="2" fill="rgba(188,140,255,0.12)" />
              <circle cx="34" cy="24" r="5" stroke="#39d2c0" strokeWidth="2" fill="rgba(57,210,192,0.12)" />
              <path d="M19,24 L19,24" stroke="#58a6ff" strokeWidth="3" strokeLinecap="round" />
              <path d="M29,24 L29,24" stroke="#bc8cff" strokeWidth="3" strokeLinecap="round" />
              <path d="M14,19 L14,14 Q24,10 24,14 L24,19" stroke="#58a6ff" strokeWidth="1.5" fill="none" opacity="0.5" />
              <path d="M24,19 L24,14 Q34,10 34,14 L34,19" stroke="#bc8cff" strokeWidth="1.5" fill="none" opacity="0.5" />
              <text x="14" y="27" textAnchor="middle" fill="#58a6ff" fontSize="6" fontWeight="700">1</text>
              <text x="24" y="27" textAnchor="middle" fill="#bc8cff" fontSize="6" fontWeight="700">2</text>
              <text x="34" y="27" textAnchor="middle" fill="#39d2c0" fontSize="6" fontWeight="700">3</text>
              <path d="M8,36 L14,30 L20,34 L26,28 L32,32 L40,26" stroke="url(#logoGrad)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
            </svg>
          </div>
          <h1 className="app-title">流水线编程</h1>
        </div>
        <div className="app-subtitle-wrap">
          <div className="multi-dots">
            {stages.map((s, i) => (
              <span key={s.key} className={`multi-dot ${i < configuredCount ? 'on' : 'off'}`}
                style={{ '--dot-color': s.color }}
                title={`${s.label}: ${i < configuredCount ? '已配置' : '未配置'}`} />
            ))}
          </div>
          <span className="app-subtitle">{configuredCount}/4 已配置</span>
        </div>
      </div>
      <div className="header-right">
        <span className="kbd-hint">Ctrl+Enter</span>
        <button className="settings-btn" onClick={onShortcutsClick} title="键盘快捷键">
          <IconKeyboard size={18} />
        </button>
        <button className="settings-btn" onClick={onSettingsClick} title="系统设置">
          <IconSettings size={18} />
        </button>
      </div>
    </header>
  )
}
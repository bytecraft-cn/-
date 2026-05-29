import React from 'react'
import { IconKeyboard } from './Icons'

const SHORTCUTS = [
  { keys: 'Ctrl + Enter', desc: '启动流水线' },
  { keys: 'Ctrl + K', desc: '打开设置' },
  { keys: 'Ctrl + H', desc: '历史记录' },
  { keys: 'Ctrl + D', desc: '代码对比' },
  { keys: 'Ctrl + L', desc: '运行日志' },
  { keys: 'Ctrl + 1', desc: '切换到产出标签' },
  { keys: 'Ctrl + 2', desc: '切换到流水标签' },
  { keys: 'Ctrl + 3', desc: '切换到日志标签' },
  { keys: '?', desc: '显示此快捷键面板' },
  { keys: 'Esc', desc: '关闭弹窗 / 停止流水线' }
]

export default function ShortcutsPanel({ onClose }) {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal shortcuts-modal">
        <div className="modal-header">
          <h3><IconKeyboard size={18} /> 键盘快捷键</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body" style={{ paddingBottom: 28 }}>
          <div className="shortcuts-list">
            {SHORTCUTS.map((s, i) => (
              <div key={i} className="shortcut-row">
                <span className="shortcut-keys">
                  {s.keys.split(' + ').map((k, j) => (
                    <React.Fragment key={j}>
                      {j > 0 && <span className="shortcut-plus">+</span>}
                      <kbd className="kbd">{k}</kbd>
                    </React.Fragment>
                  ))}
                </span>
                <span className="shortcut-desc">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>知道了</button>
        </div>
      </div>
    </div>
  )
}
import React from 'react'
import { IconAlert, IconRefresh } from './Icons'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-boundary-content">
            <IconAlert size={48} className="error-boundary-svg" />
            <h2>应用程序发生错误</h2>
            <p>{this.state.error?.message || '发生了未知错误，请尝试刷新页面'}</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              <IconRefresh size={16} /> 重新加载应用
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

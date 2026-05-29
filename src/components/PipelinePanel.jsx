import React, { useState, useEffect } from 'react'
import { PipelineStage, StageStatus, PIPELINE_STAGES_ORDER } from '../core/pipeline/PipelineContext'
import { IconSparkles, IconCode, IconBug, IconPackage, IconCheck, IconClock } from './Icons'

const STAGE_INFO = {
  [PipelineStage.PROMPT_OPTIMIZATION]: {
    label: '提示词优化',
    detail: '第1模型 · 需求结构化处理',
    IconComp: IconSparkles,
    number: '1',
    color: 'blue'
  },
  [PipelineStage.CODE_GENERATION]: {
    label: '代码生成',
    detail: '第2模型 · 智能代码编写',
    IconComp: IconCode,
    number: '2',
    color: 'purple'
  },
  [PipelineStage.CODE_DEBUGGING]: {
    label: '代码调试',
    detail: '第3模型 · Bug检测修复',
    IconComp: IconBug,
    number: '3',
    color: 'cyan'
  },
  [PipelineStage.PROJECT_ORGANIZATION]: {
    label: '项目整理',
    detail: '第4模型 · 文件结构生成',
    IconComp: IconPackage,
    number: '4',
    color: 'green'
  }
}

function StageTiming({ context, stage, status }) {
  const timing = context.getStageTiming(stage)
  if (status === StageStatus.PENDING) return <span className="stage-timing">准备就绪</span>
  if (!timing && timing !== 0) return null
  if (status === StageStatus.COMPLETED) {
    return <span className="stage-timing"><IconClock size={12} /> {timing < 1000 ? `${timing}ms` : `${(timing / 1000).toFixed(1)}s`}</span>
  }
  return <span className="stage-timing"><IconClock size={12} /> 运行中 · {(timing / 1000).toFixed(0)}s</span>
}

export default function PipelinePanel({ progress, currentStage, context }) {
  const [expandedStage, setExpandedStage] = useState(null)
  const [, setTick] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 500)
    return () => clearInterval(interval)
  }, [])

  const toggleStage = (stage) => {
    setExpandedStage(expandedStage === stage ? null : stage)
  }

  const getStageData = (stage) => {
    switch (stage) {
      case PipelineStage.PROMPT_OPTIMIZATION:  return context.optimizedPrompt
      case PipelineStage.CODE_GENERATION:       return context.generatedCode
      case PipelineStage.CODE_DEBUGGING:        return context.debuggedCode
      case PipelineStage.PROJECT_ORGANIZATION:  return context.projectStructure
      default: return ''
    }
  }

  return (
    <div className="pipeline-panel">
      <div className="pipeline-header">
        <h3 className="pipeline-title">AI流水线处理进度</h3>
        <div className="pipeline-progress-info">
          <span className="progress-percentage">{progress.percentage}%</span>
          <span className="progress-text">{progress.completed} / {progress.total}</span>
        </div>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${Math.max(progress.percentage, 2)}%` }} />
      </div>
      <div className="stages-list">
        {PIPELINE_STAGES_ORDER.map((stage, index) => {
          const info = STAGE_INFO[stage]
          const status = progress.stages[stage] || StageStatus.PENDING
          const isCurrent = currentStage === stage
          const isRunning = status === StageStatus.RUNNING
          const StageIcon = info.IconComp

          return (
            <div key={stage} className={`stage-card ${status} ${isCurrent ? 'current' : ''}`}>
              <div className="stage-connector">
                {index > 0 && <div className={`connector-line ${status === StageStatus.COMPLETED ? 'done' : ''} ${isRunning ? 'active-line' : ''}`} />}
                <div className={`stage-dot ${status}`}>
                  {status === StageStatus.COMPLETED ? <IconCheck size={16} /> : info.number}
                </div>
                {index < PIPELINE_STAGES_ORDER.length - 1 && <div className={`connector-line ${status === StageStatus.COMPLETED ? 'done' : ''} ${isRunning ? 'active-line' : ''}`} />}
              </div>
              <div className="stage-content" onClick={() => { if (status === StageStatus.COMPLETED) toggleStage(stage) }}>
                <div className="stage-header-row">
                  <span className="stage-icon"><StageIcon size={22} /></span>
                  <div className="stage-info">
                    <span className="stage-label">{info.label}</span>
                    <span className="stage-description">{info.detail}</span>
                    <StageTiming context={context} stage={stage} status={status} />
                  </div>
                  <div className={`stage-status-indicator ${status}`}>
                    {isRunning && <div className="spinner" />}
                    {status === StageStatus.FAILED && '✕'}
                    {status === StageStatus.COMPLETED && <IconCheck size={20} />}
                    {status === StageStatus.PENDING && '○'}
                  </div>
                </div>
                {isRunning && (
                  <div className="stage-running-hint">
                    <div className="typing-indicator"><span /><span /><span /></div>
                    模型处理中，请耐心等待...
                  </div>
                )}
                {status === StageStatus.COMPLETED && expandedStage === stage && (
                  <pre className="stage-output-preview">{getStageData(stage) || '(无输出内容)'}</pre>
                )}
                {status === StageStatus.FAILED && context.errors[stage] && (
                  <div className="stage-error">{context.errors[stage]}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

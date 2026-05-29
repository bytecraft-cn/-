import { useState, useEffect, useCallback, useRef } from 'react'
import PipelineEngine from '../core/pipeline/PipelineEngine'
import { PipelineStage, StageStatus } from '../core/pipeline/PipelineContext'
import { addHistory } from '../utils/history'

const pipelineEngine = new PipelineEngine()

export function usePipeline() {
  const [progress, setProgress] = useState(pipelineEngine.getProgress())
  const [currentStage, setCurrentStage] = useState(PipelineStage.IDLE)
  const [isRunning, setIsRunning] = useState(false)
  const [error, setError] = useState(null)
  const [results, setResults] = useState(null)
  const [lastInput, setLastInput] = useState('')
  const [lastLanguage, setLastLanguage] = useState('')
  const unsubscribeRef = useRef(null)

  useEffect(() => {
    const ctx = pipelineEngine.getContext()
    unsubscribeRef.current = ctx.on('stageChange', ({ stage, status }) => {
      setCurrentStage(stage)
      setProgress(pipelineEngine.getProgress())
      if (stage === PipelineStage.COMPLETED || stage === PipelineStage.FAILED) {
        setIsRunning(false)
      }
    })
    return () => { if (unsubscribeRef.current) unsubscribeRef.current() }
  }, [])

  const execute = useCallback(async (userInput, language = '') => {
    if (!userInput.trim()) {
      setError('请输入编程需求')
      return
    }
    setError(null)
    setResults(null)
    setIsRunning(true)
    setLastInput(userInput)
    setLastLanguage(language)

    try {
      const result = await pipelineEngine.execute(userInput)
      setResults(result)
      addHistory({
        input: userInput,
        language,
        results: result,
        duration: result.duration
      })
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || '执行过程中发生未知错误')
      }
    } finally {
      setIsRunning(false)
    }
  }, [])

  const abort = useCallback(() => {
    pipelineEngine.abort()
    setIsRunning(false)
  }, [])

  const reset = useCallback(() => {
    pipelineEngine.getContext().reset()
    setCurrentStage(PipelineStage.IDLE)
    setProgress(pipelineEngine.getProgress())
    setError(null)
    setResults(null)
    setIsRunning(false)
  }, [])

  const restoreHistory = useCallback((record) => {
    pipelineEngine.getContext().reset()
    const ctx = pipelineEngine.getContext()
    ctx.originalInput = record.input
    ctx.optimizedPrompt = record.results?.optimizedPrompt || ''
    ctx.generatedCode = record.results?.generatedCode || ''
    ctx.debuggedCode = record.results?.debuggedCode || ''
    ctx.projectStructure = record.results?.projectStructure || ''
    ctx.readmeContent = record.results?.readmeContent || ''
    ctx.startTime = new Date(record.timestamp).getTime()
    ctx.endTime = record.duration ? ctx.startTime + record.duration : Date.now()
    ctx.currentStage = PipelineStage.COMPLETED
    ctx.metadata = { restored: true, originalId: record.id }
    setCurrentStage(PipelineStage.COMPLETED)
    setProgress({ total: 4, completed: 4, percentage: 100, stages: { ...ctx.stageStatuses } })
    setLastInput(record.input)
    setLastLanguage(record.language || '')
    setResults(ctx.getResults())
  }, [])

  return {
    progress,
    currentStage,
    isRunning,
    error,
    results,
    lastInput,
    lastLanguage,
    execute,
    abort,
    reset,
    restoreHistory,
    context: pipelineEngine.getContext()
  }
}
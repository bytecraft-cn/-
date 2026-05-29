import { PipelineContext, PipelineStage, StageStatus, PIPELINE_STAGES_ORDER } from './PipelineContext'
import { promptOptimizer, codeGenerator, codeDebugger, projectOrganizer } from '../../services/AIModules'
import { logger } from '../../utils/logger'

const STAGE_EXECUTORS = {
  [PipelineStage.PROMPT_OPTIMIZATION]: {
    execute: (ctx, signal) => promptOptimizer.optimize(ctx.originalInput, signal),
    setResult: (ctx, result) => { ctx.optimizedPrompt = result }
  },
  [PipelineStage.CODE_GENERATION]: {
    execute: (ctx, signal) => codeGenerator.generate(ctx.optimizedPrompt, signal),
    setResult: (ctx, result) => { ctx.generatedCode = result }
  },
  [PipelineStage.CODE_DEBUGGING]: {
    execute: (ctx, signal) => codeDebugger.debug(ctx.generatedCode, ctx.originalInput, signal),
    setResult: (ctx, result) => { ctx.debuggedCode = result }
  },
  [PipelineStage.PROJECT_ORGANIZATION]: {
    execute: (ctx, signal) => projectOrganizer.organize(ctx.debuggedCode, ctx.originalInput, signal),
    setResult: (ctx, result) => { ctx.projectStructure = result }
  }
}

class PipelineEngine {
  constructor() {
    this.context = new PipelineContext()
    this.abortController = null
    this.isRunning = false
  }

  getContext() { return this.context }
  getProgress() { return this.context.getProgress() }
  isPipelineRunning() { return this.isRunning }

  abort() {
    if (this.abortController) {
      this.abortController.abort()
      this.abortController = null
    }
    this.isRunning = false
    logger.warn('Pipeline aborted by user')
  }

  async execute(userInput) {
    if (this.isRunning) {
      throw new Error('流水线正在运行中，请等待当前任务完成')
    }

    this.context.reset()
    this.context.originalInput = userInput
    this.context.startTime = Date.now()
    this.isRunning = true
    this.abortController = new AbortController()
    const signal = this.abortController.signal

    logger.info('Pipeline execution started', { inputLength: userInput.length })

    try {
      for (const stage of PIPELINE_STAGES_ORDER) {
        await this._executeStage(stage, signal)
      }

      this.context.currentStage = PipelineStage.COMPLETED
      this.context.endTime = Date.now()
      this.isRunning = false
      this.abortController = null

      logger.info('Pipeline execution completed', {
        duration: this.context.endTime - this.context.startTime
      })

      return this.context.getResults()
    } catch (error) {
      if (error.name === 'AbortError') {
        this.context.currentStage = PipelineStage.IDLE
        logger.warn('Pipeline execution aborted')
      } else {
        this.context.currentStage = PipelineStage.FAILED
        logger.error('Pipeline execution failed', { error: error.message })
      }
      this.context.endTime = Date.now()
      this.isRunning = false
      this.abortController = null
      throw error
    }
  }

  async _executeStage(stage, signal) {
    const executor = STAGE_EXECUTORS[stage]
    if (!executor) throw new Error(`Unknown stage: ${stage}`)

    this.context.setCurrentStage(stage)
    this.context.setStageStatus(stage, StageStatus.RUNNING)

    try {
      const result = await executor.execute(this.context, signal)
      executor.setResult(this.context, result)
      this.context.setStageStatus(stage, StageStatus.COMPLETED)
    } catch (error) {
      this.context.setError(stage, error.message)
      throw error
    }
  }
}

export default PipelineEngine

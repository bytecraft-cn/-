import { EventEmitter } from './EventEmitter'

export const PipelineStage = {
  IDLE: 'idle',
  PROMPT_OPTIMIZATION: 'prompt_optimization',
  CODE_GENERATION: 'code_generation',
  CODE_DEBUGGING: 'code_debugging',
  PROJECT_ORGANIZATION: 'project_organization',
  COMPLETED: 'completed',
  FAILED: 'failed'
}

export const StageStatus = {
  PENDING: 'pending',
  RUNNING: 'running',
  COMPLETED: 'completed',
  FAILED: 'failed'
}

export const PIPELINE_STAGES_ORDER = [
  PipelineStage.PROMPT_OPTIMIZATION,
  PipelineStage.CODE_GENERATION,
  PipelineStage.CODE_DEBUGGING,
  PipelineStage.PROJECT_ORGANIZATION
]

export class PipelineContext extends EventEmitter {
  constructor() {
    super()
    this.originalInput = ''
    this.optimizedPrompt = ''
    this.generatedCode = ''
    this.debuggedCode = ''
    this.projectStructure = ''
    this.readmeContent = ''
    this.currentStage = PipelineStage.IDLE
    this.stageStatuses = {}
    this.stageTimings = {}
    this.startTime = null
    this.endTime = null
    this.errors = {}
    this.metadata = {}

    PIPELINE_STAGES_ORDER.forEach(stage => {
      this.stageStatuses[stage] = StageStatus.PENDING
      this.stageTimings[stage] = { start: null, end: null }
    })
  }

  setStageStatus(stage, status) {
    this.stageStatuses[stage] = status
    if (status === StageStatus.RUNNING) {
      this.stageTimings[stage] = { start: Date.now(), end: null }
    } else if (status === StageStatus.COMPLETED || status === StageStatus.FAILED) {
      this.stageTimings[stage].end = Date.now()
    }
    this.emit('stageChange', { stage, status })
  }

  setCurrentStage(stage) {
    this.currentStage = stage
    this.emit('stageChange', { stage, status: this.stageStatuses[stage] || StageStatus.RUNNING })
  }

  setError(stage, error) {
    this.errors[stage] = error
    this.setStageStatus(stage, StageStatus.FAILED)
  }

  getStageTiming(stage) {
    const t = this.stageTimings[stage]
    if (!t || !t.start) return null
    const end = t.end || Date.now()
    return end - t.start
  }

  getProgress() {
    const stages = Object.keys(this.stageStatuses)
    const completed = stages.filter(s => this.stageStatuses[s] === StageStatus.COMPLETED).length
    return {
      total: stages.length,
      completed,
      percentage: Math.round((completed / stages.length) * 100),
      stages: { ...this.stageStatuses }
    }
  }

  hasErrors() {
    return Object.keys(this.errors).length > 0
  }

  getResults() {
    return {
      originalInput: this.originalInput,
      optimizedPrompt: this.optimizedPrompt,
      generatedCode: this.generatedCode,
      debuggedCode: this.debuggedCode,
      projectStructure: this.projectStructure,
      readmeContent: this.readmeContent,
      metadata: this.metadata,
      duration: this.endTime && this.startTime ? this.endTime - this.startTime : 0
    }
  }

  reset() {
    this.originalInput = ''
    this.optimizedPrompt = ''
    this.generatedCode = ''
    this.debuggedCode = ''
    this.projectStructure = ''
    this.readmeContent = ''
    this.currentStage = PipelineStage.IDLE
    this.startTime = null
    this.endTime = null
    this.errors = {}
    this.metadata = {}
    PIPELINE_STAGES_ORDER.forEach(stage => {
      this.stageStatuses[stage] = StageStatus.PENDING
      this.stageTimings[stage] = { start: null, end: null }
    })
  }
}

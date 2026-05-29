import { logger } from '../utils/logger'

const STAGE_KEYS = ['promptOptimizer', 'codeGenerator', 'codeDebugger', 'projectOrganizer']

const DEFAULT_PROVIDERS = {
  openai: { baseURL: 'https://api.openai.com/v1', label: 'OpenAI' },
  azure: { baseURL: '', label: 'Azure OpenAI' },
  custom: { baseURL: '', label: '自定义兼容API' }
}

class AIServiceFactory {
  constructor(stageKey) {
    this.stageKey = stageKey
    this._apiKey = ''
    this._baseURL = ''
    this._provider = 'openai'
  }

  configure({ apiKey, baseURL, provider }) {
    if (apiKey !== undefined) this._apiKey = apiKey
    if (baseURL !== undefined) this._baseURL = baseURL
    if (provider !== undefined) this._provider = provider
  }

  getConfig() {
    return {
      stageKey: this.stageKey,
      provider: this._provider,
      baseURL: this._baseURL,
      apiKey: this._apiKey,
      hasApiKey: !!this._apiKey
    }
  }

  async testConnection() {
    if (!this._apiKey) return false
    try {
      const url = this._baseURL
        ? `${this._baseURL.replace(/\/$/, '')}/models`
        : 'https://api.openai.com/v1/models'
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${this._apiKey}` }
      })
      return res.ok
    } catch {
      return false
    }
  }

  getEndpoint() {
    if (this._baseURL) {
      return `${this._baseURL.replace(/\/$/, '')}/chat/completions`
    }
    return 'https://api.openai.com/v1/chat/completions'
  }

  async callModel(modelConfig, userMessage, signal = null) {
    const url = this.getEndpoint()

    logger.info('AI Call Start', {
      stage: this.stageKey,
      model: modelConfig.name,
      provider: this._provider,
      messageLength: userMessage.length
    })

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this._apiKey}`
      },
      body: JSON.stringify({
        model: modelConfig.name,
        messages: [
          { role: 'system', content: modelConfig.systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: modelConfig.temperature,
        max_tokens: modelConfig.maxTokens
      }),
      signal
    })

    if (!response.ok) {
      const errorBody = await response.text().catch(() => '')
      const error = new Error(`API请求失败 [${this.stageKey}]: ${response.status} ${response.statusText}`)
      error.statusCode = response.status
      error.body = errorBody
      logger.error('AI Call Failed', {
        stage: this.stageKey,
        model: modelConfig.name,
        status: response.status,
        body: errorBody
      })
      throw error
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content || ''

    logger.info('AI Call Success', {
      stage: this.stageKey,
      model: modelConfig.name,
      responseLength: content.length
    })

    return content
  }

  async callWithRetry(modelConfig, userMessage, retryCount = 2, retryDelay = 1000, signal = null) {
    let lastError = null
    for (let attempt = 0; attempt <= retryCount; attempt++) {
      try {
        return await this.callModel(modelConfig, userMessage, signal)
      } catch (error) {
        lastError = error
        if (error.name === 'AbortError') throw error
        if (attempt < retryCount) {
          logger.warn(`Retry ${attempt + 1}/${retryCount}`, {
            stage: this.stageKey,
            model: modelConfig.name,
            error: error.message
          })
          await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)))
        }
      }
    }
    throw lastError
  }
}

export const aiServices = {
  promptOptimizer: new AIServiceFactory('promptOptimizer'),
  codeGenerator: new AIServiceFactory('codeGenerator'),
  codeDebugger: new AIServiceFactory('codeDebugger'),
  projectOrganizer: new AIServiceFactory('projectOrganizer')
}

export function getAllServicesConfig() {
  return STAGE_KEYS.map(key => aiServices[key].getConfig())
}

export function areAllServicesConfigured() {
  return STAGE_KEYS.every(key => aiServices[key]._apiKey)
}

export function getConfiguredCount() {
  return STAGE_KEYS.filter(key => aiServices[key]._apiKey).length
}

export { DEFAULT_PROVIDERS, STAGE_KEYS, AIServiceFactory }
export default aiServices
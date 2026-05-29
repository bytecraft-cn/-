import API_CONFIG from '../config/api.config'
import { aiServices } from './AIServiceFactory'
import { logger } from '../utils/logger'

class PromptOptimizer {
  async optimize(originalPrompt, signal = null) {
    const modelConfig = API_CONFIG.models.promptOptimizer
    const { retryCount, retryDelay } = API_CONFIG.pipeline
    const service = aiServices.promptOptimizer

    logger.info('阶段1·提示词优化 启动', {
      provider: service._provider,
      originalLength: originalPrompt.length
    })

    const result = await service.callWithRetry(
      modelConfig,
      `请优化以下编程需求提示词：\n\n${originalPrompt}`,
      retryCount,
      retryDelay,
      signal
    )

    logger.info('阶段1·提示词优化 完成', { optimizedLength: result.length })
    return result
  }
}

class CodeGenerator {
  async generate(optimizedPrompt, signal = null) {
    const modelConfig = API_CONFIG.models.codeGenerator
    const { retryCount, retryDelay } = API_CONFIG.pipeline
    const service = aiServices.codeGenerator

    logger.info('阶段2·代码生成 启动', {
      provider: service._provider,
      promptLength: optimizedPrompt.length
    })

    const result = await service.callWithRetry(
      modelConfig,
      `请根据以下需求生成完整的程序代码：\n\n${optimizedPrompt}`,
      retryCount,
      retryDelay,
      signal
    )

    logger.info('阶段2·代码生成 完成', { codeLength: result.length })
    return result
  }
}

class CodeDebugger {
  async debug(code, originalPrompt = '', signal = null) {
    const modelConfig = API_CONFIG.models.codeDebugger
    const { retryCount, retryDelay } = API_CONFIG.pipeline
    const service = aiServices.codeDebugger

    logger.info('阶段3·代码调试 启动', {
      provider: service._provider,
      codeLength: code.length
    })

    const prompt = originalPrompt
      ? `原始需求：${originalPrompt}\n\n请审查和调试以下代码：\n\n${code}`
      : `请审查和调试以下代码：\n\n${code}`

    const result = await service.callWithRetry(modelConfig, prompt, retryCount, retryDelay, signal)

    logger.info('阶段3·代码调试 完成', { resultLength: result.length })
    return result
  }
}

class ProjectOrganizer {
  async organize(code, originalPrompt = '', signal = null) {
    const modelConfig = API_CONFIG.models.projectOrganizer
    const { retryCount, retryDelay } = API_CONFIG.pipeline
    const service = aiServices.projectOrganizer

    logger.info('阶段4·项目整理 启动', {
      provider: service._provider,
      codeLength: code.length
    })

    const prompt = originalPrompt
      ? `项目需求：${originalPrompt}\n\n请整理以下代码为结构化的项目：\n\n${code}`
      : `请整理以下代码为结构化的项目：\n\n${code}`

    const result = await service.callWithRetry(modelConfig, prompt, retryCount, retryDelay, signal)

    logger.info('阶段4·项目整理 完成', { resultLength: result.length })
    return result
  }
}

export const promptOptimizer = new PromptOptimizer()
export const codeGenerator = new CodeGenerator()
export const codeDebugger = new CodeDebugger()
export const projectOrganizer = new ProjectOrganizer()
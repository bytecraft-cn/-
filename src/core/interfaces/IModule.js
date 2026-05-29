export class IModule {
  constructor(name, description) {
    this.name = name
    this.description = description
  }

  getName() {
    return this.name
  }

  getDescription() {
    return this.description
  }

  async process(input, signal = null) {
    throw new Error('Method process() must be implemented by subclass')
  }

  validate(input) {
    return input && input.length > 0
  }

  getConfig() {
    return {
      name: this.name,
      description: this.description
    }
  }
}

export const ModuleType = {
  PROMPT_OPTIMIZER: 'prompt_optimizer',
  CODE_GENERATOR: 'code_generator',
  CODE_DEBUGGER: 'code_debugger',
  PROJECT_ORGANIZER: 'project_organizer'
}

export function createPlugin(pluginConfig) {
  return {
    name: pluginConfig.name,
    version: pluginConfig.version || '1.0.0',
    type: pluginConfig.type,
    description: pluginConfig.description || '',
    process: pluginConfig.process,
    validate: pluginConfig.validate || (() => true),
    config: pluginConfig.config || {}
  }
}

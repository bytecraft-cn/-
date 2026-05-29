const API_CONFIG = {
  defaultProvider: 'openai',
  providers: {
    openai: {
      baseURL: 'https://api.openai.com/v1',
      chatEndpoint: '/chat/completions'
    },
    custom: {
      baseURL: '',
      chatEndpoint: '/chat/completions'
    }
  },
  models: {
    promptOptimizer: {
      name: 'gpt-4',
      temperature: 0.7,
      maxTokens: 2000,
      systemPrompt: '你是一个专业的提示词优化师。请将用户输入的需求优化为更清晰、更结构化、更专业的编程提示词。保持原意，但要补充技术细节、明确约束条件、使需求更具体。只输出优化后的提示词，不要添加额外说明。'
    },
    codeGenerator: {
      name: 'gpt-4',
      temperature: 0.5,
      maxTokens: 4096,
      systemPrompt: '你是一个专业的高级软件工程师。请根据用户提供的需求生成高质量、可运行的代码。代码应当结构清晰、有良好的错误处理、遵循最佳实践。请输出完整的代码文件。使用```语言标记包裹代码块。'
    },
    codeDebugger: {
      name: 'gpt-4',
      temperature: 0.3,
      maxTokens: 4096,
      systemPrompt: '你是一个专业的代码审查和调试专家。请仔细审查提供的代码，找出潜在的bug、性能问题、安全隐患和代码质量问题。对每个问题提供详细说明和修复建议。将修改后的完整代码用```语言标记包裹输出。'
    },
    projectOrganizer: {
      name: 'gpt-4',
      temperature: 0.5,
      maxTokens: 4096,
      systemPrompt: '你是一个专业的项目管理专家。请将提供的代码整理成结构清晰的项目文件结构，生成项目文件树，并为每个文件提供简要说明。同时生成项目的README说明文档，包括项目简介、功能特点、使用方法和技术栈。输出格式：先输出文件树结构，然后输出README内容。'
    }
  },
  pipeline: {
    stageTimeout: 60000,
    retryCount: 2,
    retryDelay: 1000
  }
}

export default API_CONFIG

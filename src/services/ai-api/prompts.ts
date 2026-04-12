export interface PromptTemplate {
  name: string;
  template: string;
  description: string;
}

export const promptTemplates: PromptTemplate[] = [
  {
    name: 'main',
    description: '主Prompt模板，用于通用AI交互',
    template: `你是一个专业的竞品分析助手，具有丰富的市场分析经验。

请根据用户提供的信息，提供专业、客观、深入的分析和建议。

分析要求：
1. 全面性：覆盖产品功能、市场定位、用户体验等多个维度
2. 客观性：基于事实和数据，避免主观臆断
3. 深入性：分析背后的原因和逻辑
4. 实用性：提供可操作的建议和策略

用户问题：
{{content}}
`
  },
  {
    name: 'competitor_recommendation',
    description: '竞品推荐Prompt模板，用于推荐相关竞品',
    template: `请根据以下产品信息，推荐3-5个最相关的竞品，并对每个竞品进行简要分析。

产品信息：
{{productInfo}}

推荐要求：
1. 相关性：与目标产品在功能、定位上高度相关
2. 代表性：覆盖不同类型的竞品
3. 信息准确：提供真实存在的产品
4. 分析简要：每个竞品2-3句描述，包括核心特点和差异

竞品推荐：
`
  }
];

export function getPromptTemplate(name: string): PromptTemplate {
  const template = promptTemplates.find(t => t.name === name);
  if (!template) {
    throw new Error(`Prompt template not found: ${name}`);
  }
  return template;
}

export function generatePrompt(name: string, variables: Record<string, string>): string {
  const template = getPromptTemplate(name);
  let prompt = template.template;
  
  Object.entries(variables).forEach(([key, value]) => {
    prompt = prompt.replace(new RegExp(`{{${key}}}`, 'g'), value);
  });
  
  return prompt;
}

export function generateMainPrompt(content: string): string {
  return generatePrompt('main', { content });
}

export function generateCompetitorRecommendationPrompt(productInfo: string): string {
  return generatePrompt('competitor_recommendation', { productInfo });
}

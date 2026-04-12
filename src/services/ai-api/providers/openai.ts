import { AIProvider, AIChatRequest, AIChatResponse } from '../types';

export class OpenAIProvider implements AIProvider {
  private apiKey: string;
  private apiBaseUrl: string;
  private defaultModel: string;

  constructor(apiKey: string, apiBaseUrl: string = 'https://api.openai.com/v1', defaultModel: string = 'gpt-3.5-turbo') {
    this.apiKey = apiKey;
    this.apiBaseUrl = apiBaseUrl;
    this.defaultModel = defaultModel;
  }

  async chat(request: AIChatRequest): Promise<AIChatResponse> {
    const url = `${this.apiBaseUrl}/chat/completions`;
    const model = request.model || this.defaultModel;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: request.temperature || 0.7,
        max_tokens: request.max_tokens || 1000,
        ...request
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return {
      content: data.choices[0]?.message?.content || '',
      model: data.model,
      usage: data.usage
    };
  }
}

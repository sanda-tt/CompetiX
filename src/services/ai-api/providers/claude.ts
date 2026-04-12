import { AIProvider, AIChatRequest, AIChatResponse } from '../types';

export class ClaudeProvider implements AIProvider {
  private apiKey: string;
  private apiBaseUrl: string;
  private defaultModel: string;

  constructor(apiKey: string, apiBaseUrl: string = 'https://api.anthropic.com/v1', defaultModel: string = 'claude-3-opus-20240229') {
    this.apiKey = apiKey;
    this.apiBaseUrl = apiBaseUrl;
    this.defaultModel = defaultModel;
  }

  async chat(request: AIChatRequest): Promise<AIChatResponse> {
    const url = `${this.apiBaseUrl}/messages`;
    const model = request.model || this.defaultModel;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.apiKey,
        'anthropic-version': '2023-06-01'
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
      throw new Error(errorData.error?.message || `Claude API error: ${response.status}`);
    }

    const data = await response.json();
    return {
      content: data.content[0]?.text || '',
      model: data.model,
      usage: data.usage
    };
  }
}

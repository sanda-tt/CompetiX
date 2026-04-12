import { AIProvider, AIChatRequest, AIChatResponse } from '../types';

export class GeminiProvider implements AIProvider {
  private apiKey: string;
  private apiBaseUrl: string;
  private defaultModel: string;

  constructor(apiKey: string, apiBaseUrl: string = 'https://generativelanguage.googleapis.com/v1', defaultModel: string = 'gemini-1.5-pro') {
    this.apiKey = apiKey;
    this.apiBaseUrl = apiBaseUrl;
    this.defaultModel = defaultModel;
  }

  async chat(request: AIChatRequest): Promise<AIChatResponse> {
    const modelPath = this.defaultModel.replace(/\//g, '%2F');
    const url = `${this.apiBaseUrl}/models/${modelPath}:generateContent?key=${this.apiKey}`;

    const geminiMessages = request.messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : msg.role,
      parts: [{ text: msg.content }]
    }));

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: geminiMessages,
        temperature: request.temperature || 0.7,
        max_output_tokens: request.max_tokens || 1000,
        ...request
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.map((part: any) => part.text).join('') || '';
    
    return {
      content,
      model: this.defaultModel,
      usage: data.usageMetadata
    };
  }
}

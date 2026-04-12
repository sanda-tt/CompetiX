import { OpenAIProvider } from './providers/openai';
import { ClaudeProvider } from './providers/claude';
import { GeminiProvider } from './providers/gemini';
import { getProviderConfig, getDefaultProvider } from './config';
import { AIChatRequest, AIChatResponse, AIProvider } from './types';

export class AIService {
  private provider: AIProvider;

  constructor(providerName?: string) {
    const provider = providerName || getDefaultProvider();
    this.provider = this.createProvider(provider);
  }

  private createProvider(providerName: string): AIProvider {
    const config = getProviderConfig(providerName);
    
    switch (providerName) {
      case 'openai':
        return new OpenAIProvider(config.apiKey!);
      case 'claude':
        return new ClaudeProvider(config.apiKey!);
      case 'gemini':
        return new GeminiProvider(config.apiKey!);
      default:
        throw new Error(`Unsupported provider: ${providerName}`);
    }
  }

  async chat(request: AIChatRequest): Promise<AIChatResponse> {
    return this.provider.chat(request);
  }

  async generateContent(prompt: string, options?: any): Promise<string> {
    const request: AIChatRequest = {
      messages: [{ role: 'user', content: prompt }],
      ...options
    };
    
    const response = await this.chat(request);
    return response.content;
  }

  setProvider(providerName: string) {
    this.provider = this.createProvider(providerName);
  }
}

export const aiService = new AIService();

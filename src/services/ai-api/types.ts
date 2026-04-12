export interface AIChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface AIChatRequest {
  messages: AIChatMessage[];
  model?: string;
  temperature?: number;
  max_tokens?: number;
  [key: string]: any;
}

export interface AIChatResponse {
  content: string;
  model?: string;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  [key: string]: any;
}

export interface AIProvider {
  chat(request: AIChatRequest): Promise<AIChatResponse>;
}

export interface ProviderConfig {
  apiKey: string | null;
  apiBaseUrl?: string;
  defaultModel: string;
}

export interface AIConfig {
  defaultProvider: string;
  providers: {
    [key: string]: ProviderConfig;
  };
}

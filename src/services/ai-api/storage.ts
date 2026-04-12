import { AIConfig, ProviderConfig } from './types';

const STORAGE_KEY = 'ai-service-config';

export function saveConfig(config: AIConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('Failed to save AI config:', error);
  }
}

export function loadConfig(): AIConfig {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load AI config:', error);
  }
  
  return getDefaultConfig();
}

export function getDefaultConfig(): AIConfig {
  return {
    defaultProvider: 'openai',
    providers: {
      openai: {
        apiKey: null,
        apiBaseUrl: 'https://api.openai.com/v1',
        defaultModel: 'gpt-3.5-turbo'
      },
      claude: {
        apiKey: null,
        apiBaseUrl: 'https://api.anthropic.com/v1',
        defaultModel: 'claude-3-opus-20240229'
      },
      gemini: {
        apiKey: null,
        apiBaseUrl: 'https://generativelanguage.googleapis.com/v1',
        defaultModel: 'gemini-1.5-pro'
      }
    }
  };
}

export function updateProviderConfig(providerName: string, config: Partial<ProviderConfig>): void {
  const currentConfig = loadConfig();
  currentConfig.providers[providerName] = {
    ...currentConfig.providers[providerName],
    ...config
  };
  saveConfig(currentConfig);
}

export function updateDefaultProvider(providerName: string): void {
  const currentConfig = loadConfig();
  currentConfig.defaultProvider = providerName;
  saveConfig(currentConfig);
}

export function clearConfig(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear AI config:', error);
  }
}

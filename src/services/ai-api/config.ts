import { loadConfig, updateProviderConfig, updateDefaultProvider } from './storage';
import { ProviderConfig } from './types';

export function getConfig() {
  return loadConfig();
}

export function getDefaultProvider(): string {
  const config = loadConfig();
  return config.defaultProvider;
}

export function getProviderConfig(providerName: string): ProviderConfig {
  const config = loadConfig();
  return config.providers[providerName] || {
    apiKey: null,
    defaultModel: 'gpt-3.5-turbo'
  };
}

export function setProviderApiKey(providerName: string, apiKey: string): void {
  updateProviderConfig(providerName, { apiKey });
}

export function setDefaultProvider(providerName: string): void {
  updateDefaultProvider(providerName);
}

export function hasApiKey(providerName: string): boolean {
  const config = loadConfig();
  return !!config.providers[providerName]?.apiKey;
}

export function getAllProviders(): string[] {
  const config = loadConfig();
  return Object.keys(config.providers);
}

declare global {
  interface Window {
    __LITTLEMIND_CONFIG__?: {
      apiBaseUrl?: string;
    };
  }
}

const configuredUrl =
  typeof window === 'undefined'
    ? ''
    : window.__LITTLEMIND_CONFIG__?.apiBaseUrl ?? '';

export const API_BASE_URL = configuredUrl.replace(/\/+$/, '');

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}


const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export const getApiAssetUrl = path => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (API_BASE_URL.startsWith('/')) {
    return normalizedPath;
  }

  return new URL(normalizedPath, API_BASE_URL).toString();
};

export const apiRequest = async (
  endpoint,
  { method = 'GET', body, token } = {}
) => {
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const headers = isFormData ? {} : { 'Content-Type': 'application/json' };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      ...headers,
      'Cache-Control': 'no-cache'
    },
    credentials: 'include',
    cache: 'no-store',
    ...(body !== undefined && {
      body: isFormData ? body : JSON.stringify(body)
    })
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : { message: await response.text() };

  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }

  return data;
};

const FALLBACK_API_URL = 'http://localhost:5000/api';

export const API_URL = import.meta.env.VITE_API_URL || FALLBACK_API_URL;

const stripTrailingSlash = (value) => value.replace(/\/+$/, '');

const stripApiSuffix = (pathname) => pathname.replace(/\/api\/?$/, '');

export const API_ORIGIN = (() => {
  try {
    const url = new URL(API_URL);
    url.pathname = stripApiSuffix(url.pathname);
    return stripTrailingSlash(url.toString());
  } catch {
    return 'http://localhost:5000';
  }
})();

export const apiUrl = (path) => {
  const normalizedBase = API_URL.endsWith('/') ? API_URL : `${API_URL}/`;
  return new URL(path.replace(/^\/+/, ''), normalizedBase).toString();
};

export const resolveImageUrl = (value) => {
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return `${API_ORIGIN}${value}`;
  return value;
};


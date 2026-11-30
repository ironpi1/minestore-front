import axios from 'axios';
import { AUTH_LOGIN_ENDPOINT } from './endpoints';
import { clearStoredAuth, getStoredAuth } from '../utils/storage';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    || import.meta.env.VITE_API_BASE_URL
    || 'https://minestore-back.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const session = getStoredAuth();
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const headers = error.config?.headers;
    const authorization = headers?.Authorization
      ?? headers?.authorization
      ?? headers?.get?.('Authorization');
    const requestUrl = (error.config?.url ?? '').split('?')[0];
    const isLoginRequest = requestUrl.endsWith(AUTH_LOGIN_ENDPOINT);

    if (
      error.response?.status === 401
      && typeof authorization === 'string'
      && authorization
      && !isLoginRequest
    ) {
      const requestToken = authorization.replace(/^Bearer\s+/i, '');
      const currentToken = getStoredAuth()?.token;

      if (!currentToken || currentToken === requestToken) {
        clearStoredAuth();
        window.location.assign('/login');
      }
    }

    return Promise.reject(error);
  }
);

export default api;
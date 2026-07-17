import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Em dev, o servidor de auth roda na mesma máquina que o Metro — extrai o IP
// dela do hostUri (ex.: "192.168.1.105:8081"), então funciona em celular
// físico e emulador sem configurar nada.
const devHost = Constants.expoConfig?.hostUri?.split(':')[0];

export const API_URL = devHost
  ? `http://${devHost}:3333`
  : Platform.OS === 'android'
  ? 'http://10.0.2.2:3333'
  : 'http://localhost:3333';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Sem conexão com o servidor. Tenta de novo em instantes.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error ?? 'Algo deu errado. Tenta de novo.');
  }
  return data as T;
}

export function login(email: string, password: string) {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function register(name: string, email: string, password: string) {
  return request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

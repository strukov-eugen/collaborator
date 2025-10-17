import { jwtDecode } from 'jwt-decode';

/**
 * Декодирует JWT токен и извлекает полезную нагрузку
 * @param token - JWT токен
 * @returns Расшифрованный объект с userId или null
 */
export const decodeToken = (token: string): { userId?: string; [key: string]: any } | null => {
  try {
    const decoded = jwtDecode<{ userId?: string }>(token);
    return decoded;
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
};

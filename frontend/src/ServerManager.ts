import axios from 'axios';
import type { AxiosInstance } from 'axios';
import { API_URL } from './config';

export class ServerManager {
  private static instance: ServerManager;
  protected apiClient: AxiosInstance;
  private baseApiUrl: string = API_URL;

  private constructor() {
    // Инициализация Axios
    this.apiClient = axios.create({
      baseURL: this.baseApiUrl,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Пример простого перехватчика ошибок
    this.apiClient.interceptors.response.use(
      response => response,
      error => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  public static getInstance(): ServerManager {
    if (!ServerManager.instance) {
      ServerManager.instance = new ServerManager();
    }
    return ServerManager.instance;
  }

  // Простейшие методы API
  public async get<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await this.apiClient.get<T>(url, { params });
    return response.data;
  }

  public async post<T>(url: string, data: any): Promise<T> {
    const response = await this.apiClient.post<T>(url, data);
    return response.data;
  }

  public async put<T>(url: string, data: any): Promise<T> {
    const response = await this.apiClient.put<T>(url, data);
    return response.data;
  }

  public async delete<T>(url: string): Promise<T> {
    const response = await this.apiClient.delete<T>(url);
    return response.data;
  }
}

const serverManager = ServerManager.getInstance();
export default serverManager;
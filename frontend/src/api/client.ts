// frontend/src/api/client.ts
import axios, { AxiosResponse } from 'axios';
import type { News } from '../types/news';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
});

// GET /news o /news?category=mundo
export const getNews = (category?: string): Promise<AxiosResponse<News[]>> =>
  api.get<News[]>('/news', {
    params: category ? { category } : {},
  });

// POST /news con FormData (texto + imagen)
export const createNews = (
  formData: FormData
): Promise<AxiosResponse<News>> =>
  api.post<News>('/news', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// POST /ai/ask
export const askGemma = (
  question: string,
  newsId?: number
): Promise<AxiosResponse<{ answer: string }>> =>
  api.post<{ answer: string }>('/ai/ask', { question, newsId });

export default api;

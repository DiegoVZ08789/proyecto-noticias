// frontend/src/types/news.ts

// Todas las secciones que manejas
export type NewsCategory = 'general' | 'mundo' | 'deportes' | 'tecnologia';

export interface News {
  id: number;
  title: string;
  body: string;
  author?: string | null;
  category: NewsCategory;
  image_url?: string | null;   // URL externa
  image_path?: string | null;  // ruta del backend /uploads/...
  created_at: string;
}

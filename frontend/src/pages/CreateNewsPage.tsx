// frontend/src/pages/CreateNewsPage.tsx
import React, { useState } from 'react';
import '../App.css';
import { createNews } from '../api/client';
import type { NewsCategory } from '../types/news';

const CreateNewsPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<NewsCategory>('general');

  const [imageMode, setImageMode] = useState<'none' | 'url' | 'file'>('none');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!title.trim() || !body.trim()) {
      setMessage('Título y contenido son obligatorios.');
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append('title', title);
      formData.append('body', body);
      formData.append('category', category);
      if (author) formData.append('author', author);

      if (imageMode === 'url' && imageUrl.trim()) {
        formData.append('imageUrl', imageUrl.trim());
      }

      if (imageMode === 'file' && imageFile) {
        formData.append('image', imageFile);
      }

      await createNews(formData);

      setMessage('✅ Noticia creada correctamente.');
      setTitle('');
      setBody('');
      setAuthor('');
      setCategory('general');
      setImageMode('none');
      setImageUrl('');
      setImageFile(null);
    } catch (err) {
      console.error(err);
      setMessage('❌ Ocurrió un error al crear la noticia.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Nueva noticia</h1>
        <p>Crea una noticia para cualquier sección.</p>
      </header>

      <main className="app-layout">
        <section className="content">
          <div className="card">
            <h2>Formulario de creación</h2>

            <form onSubmit={handleSubmit} className="form">
              <input
                type="text"
                placeholder="Título"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                type="text"
                placeholder="Autor (opcional)"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />

              <div className="image-mode">
                <span>Sección:</span>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as NewsCategory)
                  }
                >
                  <option value="general">General</option>
                  <option value="mundo">Mundo</option>
                  <option value="deportes">Deportes</option>
                  <option value="tecnologia">Tecnología</option>
                </select>
              </div>

              <textarea
                placeholder="Contenido de la noticia"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={6}
              />

              <div className="image-mode">
                <span>Imagen:</span>
                <label>
                  <input
                    type="radio"
                    name="imageMode"
                    value="none"
                    checked={imageMode === 'none'}
                    onChange={() => setImageMode('none')}
                  />
                  Ninguna
                </label>
                <label>
                  <input
                    type="radio"
                    name="imageMode"
                    value="url"
                    checked={imageMode === 'url'}
                    onChange={() => setImageMode('url')}
                  />
                  URL
                </label>
                <label>
                  <input
                    type="radio"
                    name="imageMode"
                    value="file"
                    checked={imageMode === 'file'}
                    onChange={() => setImageMode('file')}
                  />
                  Archivo
                </label>
              </div>

              {imageMode === 'url' && (
                <input
                  type="text"
                  placeholder="https://ejemplo.com/imagen.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              )}

              {imageMode === 'file' && (
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setImageFile(
                      e.target.files ? e.target.files[0] : null
                    )
                  }
                />
              )}

              <button type="submit" disabled={loading}>
                {loading ? 'Guardando...' : 'Publicar noticia'}
              </button>
            </form>

            {message && <p style={{ marginTop: '1rem' }}>{message}</p>}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CreateNewsPage;

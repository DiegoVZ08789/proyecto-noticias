// frontend/src/pages/NewsDashboard.tsx
import React, { useEffect, useState } from 'react';
import '../App.css';
import { getNews, askGemma } from '../api/client';
import type { News, NewsCategory } from '../types/news';

interface NewsDashboardProps {
  category?: NewsCategory;        // categoría a filtrar
  headerTitle?: string;           // título grande
  headerSubtitle?: string;        // subtítulo
}

const NewsDashboard: React.FC<NewsDashboardProps> = ({
  category = 'general',
  headerTitle = 'Página de Noticias',
  headerSubtitle = 'Panel de noticias.',
}) => {
  const [news, setNews] = useState<News[]>([]);
  const [selected, setSelected] = useState<News | null>(null);
  const [loading, setLoading] = useState(false);

  const [question, setQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string>('');
  const [asking, setAsking] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Cargar noticias según categoría
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await getNews(category === 'general' ? undefined : category);
        setNews(res.data);
        setSelected(res.data[0] ?? null);
      } catch (err) {
        console.error('Error cargando noticias', err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [category]);

  const handleAskGemma = async () => {
    if (!question.trim()) return;

    try {
      setAsking(true);
      setAiAnswer('');
      const res = await askGemma(
        question,
        selected ? selected.id : undefined
      );
      setAiAnswer(res.data.answer);
    } catch (err) {
      console.error('Error preguntando a Gemma', err);
      setAiAnswer('Ocurrió un error al consultar a Gemma.');
    } finally {
      setAsking(false);
    }
  };

  const closeChat = () => {
    setIsChatOpen(false);
    setQuestion('');
    setAiAnswer('');
  };

  const getImageSrc = (item: News): string | null => {
    if (item.image_url) return item.image_url;
    if (item.image_path) return `http://localhost:4000${item.image_path}`;
    return null;
  };

  return (
    <>
      <div className="app">
        <header className="app-header">
          <h1>{headerTitle}</h1>
          <p>{headerSubtitle}</p>
        </header>

        <main className="app-layout">
          {/* Columna izquierda: lista de noticias */}
          <section className="sidebar">
            <h2>Noticias</h2>
            {loading && <p>Cargando...</p>}
            {!loading && news.length === 0 && (
              <p>No hay noticias aún.</p>
            )}
            <ul className="news-list">
              {news.map((item) => (
                <li
                  key={item.id}
                  className={
                    selected && selected.id === item.id
                      ? 'news-item active'
                      : 'news-item'
                  }
                  onClick={() => setSelected(item)}
                >
                  <h3>{item.title}</h3>
                  <small>
                    {new Date(item.created_at).toLocaleString()}
                  </small>
                  {item.author && (
                    <small className="author">
                      Autor: {item.author}
                    </small>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Columna derecha: detalle */}
          <section className="content">
            <div className="card">
              <h2>Detalle de la noticia</h2>
              {selected ? (
                <>
                  <h3>{selected.title}</h3>

                  {getImageSrc(selected) && (
                    <div className="news-image">
                      <img
                        src={getImageSrc(selected)!}
                        alt={selected.title}
                      />
                    </div>
                  )}

                  <p>{selected.body}</p>
                  <small>
                    Publicada:{' '}
                    {new Date(selected.created_at).toLocaleString()}
                  </small>
                  {selected.author && (
                    <small> · Autor: {selected.author}</small>
                  )}
                  <small> · Sección: {selected.category}</small>
                </>
              ) : (
                <p>Selecciona una noticia de la lista.</p>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* BOTÓN FLOTANTE IA */}
      <button
        className="ia-fab"
        type="button"
        onClick={() => setIsChatOpen(true)}
      >
        CHAT
      </button>

      {/* MODAL IA */}
      {isChatOpen && (
        <div className="ia-modal-backdrop" onClick={closeChat}>
          <div
            className="ia-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ia-modal-header">
              <h2>Gemma IA</h2>
              <button
                className="ia-close-btn"
                type="button"
                onClick={closeChat}
              >
                ✕
              </button>
            </div>

            <p className="ia-modal-subtitle">
              Pregunta sobre la noticia seleccionada:
              <strong>
                {' '}
                {selected ? selected.title : 'ninguna seleccionada'}
              </strong>
            </p>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Escribe tu pregunta..."
              rows={4}
            />

            <button
              type="button"
              onClick={handleAskGemma}
              disabled={asking || !question.trim()}
            >
              {asking ? 'Preguntando...' : 'Preguntar al Chat'}
            </button>

            {aiAnswer && (
              <div className="ia-answer ia-answer-modal">
                <h3>Respuesta de Gemma:</h3>
                <p>{aiAnswer}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default NewsDashboard;

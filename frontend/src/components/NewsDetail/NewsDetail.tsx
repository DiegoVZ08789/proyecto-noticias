// src/components/NewsDetail/NewsDetail.tsx
import React, { useState } from 'react';
import type { News } from '../../types/news';
import { askGemma } from '../../api/client';
import './NewsDetail.css';

interface Props {
  item: News;
}

export const NewsDetail: React.FC<Props> = ({ item }) => {
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleAsk = async () => {
    if (!question) return;

    try {
      setLoading(true);
      const res = await askGemma(question, item.id);   // <- res tiene tipo AxiosResponse<{answer:string}>
      setAnswer(res.data.answer);
    } catch (err) {
      console.error('Error consultando a Gemma', err);
      setAnswer('Ocurrió un error consultando a Gemma.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="detail">
      <h2>{item.title}</h2>
      <p className="detail-meta">
        {item.author || 'Anónimo'} ·{' '}
        {item.created_at
          ? new Date(item.created_at).toLocaleDateString()
          : ''}
      </p>
      <p className="detail-body">{item.body}</p>

      <div className="ai-box">
        <h3>Pregúntale a Gemma sobre esta noticia</h3>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Pide un resumen, un análisis o haz una pregunta específica…"
        />
        <button onClick={handleAsk} disabled={loading || !question}>
          {loading ? 'Consultando…' : 'Preguntar a Gemma'}
        </button>

        {answer && (
          <div className="ai-answer">
            <h4>Respuesta de Gemma:</h4>
            <p>{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
};

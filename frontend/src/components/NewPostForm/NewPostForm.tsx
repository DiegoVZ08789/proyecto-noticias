import React, { useState } from 'react';
import './NewPostForm.css';
import type { News } from '../../types/news';

interface Props {
  onCreate: (payload: Omit<News, 'id' | 'created_at'>) => Promise<void> | void;
}

export const NewPostForm: React.FC<Props> = ({ onCreate }) => {
  const [title, setTitle] = useState<string>('');
  const [author, setAuthor] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [sending, setSending] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;

    try {
      setSending(true);
      await onCreate({ title, author, body });
      setTitle('');
      setAuthor('');
      setBody('');
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="new-post" onSubmit={handleSubmit}>
      <h2>Nueva noticia</h2>

      <label>
        Título
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Titular principal"
        />
      </label>

      <label>
        Autor (opcional)
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Nombre del autor"
        />
      </label>

      <label>
        Contenido
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Escribe aquí el contenido de la noticia…"
        />
      </label>

      <button type="submit" disabled={sending || !title || !body}>
        {sending ? 'Publicando…' : 'Publicar noticia'}
      </button>
    </form>
  );
};

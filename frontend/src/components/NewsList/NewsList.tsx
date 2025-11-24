import React from 'react';
import type { News } from '../../types/news';
import './NewsList.css';

interface Props {
  items: News[];
  selectedId?: number;
  onSelect: (item: News) => void;
}

export const NewsList: React.FC<Props> = ({ items, selectedId, onSelect }) => {
  if (!items || items.length === 0) {
    return <p>No hay noticias publicadas todavía.</p>;
  }

  return (
    <ul className="news-list">
      {items.map((n) => (
        <li
          key={n.id}
          className={`news-item ${selectedId === n.id ? 'selected' : ''}`}
          onClick={() => onSelect(n)}
        >
          <h3>{n.title}</h3>
          <p className="meta">
            {n.author || 'Anónimo'} ·{' '}
            {n.created_at ? new Date(n.created_at).toLocaleString() : ''}
          </p>
          <p className="excerpt">
            {n.body.length > 140 ? n.body.slice(0, 140) + '…' : n.body}
          </p>
        </li>
      ))}
    </ul>
  );
};

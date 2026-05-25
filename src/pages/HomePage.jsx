import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookCard } from '../components/BookCard';
import { Loading } from '../components/Loading';
import { bookService } from '../services/bookService';
import { getErrorMessage } from '../services/api';

export function HomePage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    bookService
      .list({ limit: 6, availableOnly: 'true', sortBy: 'createdAt', sortOrder: 'desc' })
      .then((res) => setBooks(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Biblioteca digital</span>
          <h1>Descubra, alugue e comente seus livros favoritos</h1>
          <p>
            Explore o catálogo, reserve exemplares disponíveis e acompanhe seus aluguéis em um só
            lugar.
          </p>
          <div className="hero-actions">
            <Link to="/catalogo" className="btn btn-primary">
              Ver catálogo
            </Link>
            <Link to="/registro" className="btn btn-secondary">
              Criar conta
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Destaques disponíveis</h2>
          <Link to="/catalogo" className="link-muted">
            Ver todos →
          </Link>
        </div>

        {loading && <Loading label="Carregando livros..." />}
        {error && <p className="text-error">{error}</p>}
        {!loading && !error && (
          <div className="book-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

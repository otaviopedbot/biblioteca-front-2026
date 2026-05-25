import { Link } from 'react-router-dom';

export function BookCard({ book }) {
  const unavailable = book.availableQuantity < 1;

  return (
    <article className="book-card">
      <div className="book-card-cover">
        {book.imageUrl ? (
          <img src={book.imageUrl} alt={`Capa de ${book.title}`} loading="lazy" />
        ) : (
          <div className="book-card-placeholder">
            <span>{book.title.charAt(0)}</span>
          </div>
        )}
        {unavailable && <span className="badge badge-muted">Indisponível</span>}
      </div>
      <div className="book-card-body">
        <span className="book-card-category">{book.category}</span>
        <h3>{book.title}</h3>
        <p className="book-card-author">{book.author}</p>
        <div className="book-card-footer">
          <span className="stock">
            {book.availableQuantity} de {book.totalQuantity} disponíveis
          </span>
          <Link to={`/livros/${book.id}`} className="btn btn-primary btn-sm">
            Ver detalhes
          </Link>
        </div>
      </div>
    </article>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert } from '../components/Alert';
import { Loading } from '../components/Loading';
import { useAuth } from '../hooks/useAuth';
import { bookService } from '../services/bookService';
import { commentService } from '../services/commentService';
import { rentalService } from '../services/rentalService';
import { getErrorMessage } from '../services/api';

export function BookDetailPage() {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [commentText, setCommentText] = useState('');
  const [rentDays, setRentDays] = useState(7);
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const loadBook = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await bookService.getById(id);
      setBook(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadBook();
  }, [loadBook]);

  const handleRent = async () => {
    if (!isAuthenticated) return;
    setActionLoading(true);
    setError('');
    setSuccess('');
    try {
      await rentalService.create(Number(id), rentDays);
      setSuccess('Livro alugado com sucesso!');
      await loadBook();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setActionLoading(true);
    setError('');
    try {
      await commentService.create(Number(id), commentText.trim());
      setCommentText('');
      setSuccess('Comentário publicado!');
      await loadBook();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateComment = async (commentId) => {
    setActionLoading(true);
    try {
      await commentService.update(commentId, editContent);
      setEditingId(null);
      await loadBook();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Remover este comentário?')) return;
    setActionLoading(true);
    try {
      await commentService.remove(commentId);
      await loadBook();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loading fullPage label="Carregando livro..." />;
  if (!book) {
    return (
      <div className="container page">
        <p className="text-error">{error || 'Livro não encontrado'}</p>
        <Link to="/catalogo">Voltar ao catálogo</Link>
      </div>
    );
  }

  const canRent = isAuthenticated && book.availableQuantity > 0;

  return (
    <div className="container page">
      <Link to="/catalogo" className="back-link">
        ← Voltar ao catálogo
      </Link>

      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      <div className="book-detail">
        <div className="book-detail-cover">
          {book.imageUrl ? (
            <img src={book.imageUrl} alt={book.title} />
          ) : (
            <div className="book-card-placeholder large">
              <span>{book.title.charAt(0)}</span>
            </div>
          )}
        </div>
        <div className="book-detail-info">
          <span className="book-card-category">{book.category}</span>
          <h1>{book.title}</h1>
          <p className="book-detail-author">{book.author}</p>
          <p className="book-detail-meta">
            ISBN: {book.isbn} · {book.publishedYear}
          </p>
          <p className="stock-badge">
            {book.availableQuantity} de {book.totalQuantity} exemplares disponíveis
          </p>
          {book.description && <p className="book-detail-desc">{book.description}</p>}

          {canRent && (
            <div className="rent-box">
              <label htmlFor="days">Dias de aluguel</label>
              <input
                id="days"
                type="number"
                min={1}
                max={30}
                value={rentDays}
                onChange={(e) => setRentDays(Number(e.target.value))}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleRent}
                disabled={actionLoading}
              >
                {actionLoading ? 'Processando...' : 'Alugar livro'}
              </button>
            </div>
          )}

          {!isAuthenticated && book.availableQuantity > 0 && (
            <p className="hint">
              <Link to="/login">Faça login</Link> para alugar este livro.
            </p>
          )}
          {book.availableQuantity < 1 && (
            <p className="hint text-warning">Este livro está indisponível no momento.</p>
          )}
        </div>
      </div>

      <section className="comments-section">
        <h2>Comentários ({book.comments?.length || 0})</h2>

        {isAuthenticated && (
          <form className="comment-form" onSubmit={handleComment}>
            <textarea
              placeholder="Escreva seu comentário..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows={3}
              required
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={actionLoading}>
              Comentar
            </button>
          </form>
        )}

        <ul className="comment-list">
          {(book.comments || []).map((comment) => {
            const isOwner = user?.id === comment.user?.id;
            const canModerate = user?.role === 'ADMIN' || isOwner;

            return (
              <li key={comment.id} className="comment-item">
                <div className="comment-header">
                  <strong>{comment.user?.name || 'Usuário'}</strong>
                  <time>{new Date(comment.createdAt).toLocaleString('pt-BR')}</time>
                </div>
                {editingId === comment.id ? (
                  <div className="comment-edit">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={2}
                    />
                    <div className="comment-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleUpdateComment(comment.id)}
                        disabled={actionLoading}
                      >
                        Salvar
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setEditingId(null)}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <p>{comment.content}</p>
                )}
                {canModerate && editingId !== comment.id && (
                  <div className="comment-actions">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setEditingId(comment.id);
                        setEditContent(comment.content);
                      }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteComment(comment.id)}
                    >
                      Remover
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

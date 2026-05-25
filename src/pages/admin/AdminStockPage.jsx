import { useEffect, useState } from 'react';
import { Alert } from '../../components/Alert';
import { Loading } from '../../components/Loading';
import { bookService } from '../../services/bookService';
import { getErrorMessage } from '../../services/api';

export function AdminStockPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    bookService
      .list({ limit: 100, sortBy: 'title', sortOrder: 'asc' })
      .then((res) => setBooks(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const handleAddStock = async (bookId) => {
    const quantity = Number(quantities[bookId]);
    if (!quantity || quantity < 1) {
      setError('Informe uma quantidade válida.');
      return;
    }
    setError('');
    setSuccess('');
    try {
      await bookService.addStock(bookId, quantity);
      setSuccess('Estoque atualizado!');
      const res = await bookService.list({ limit: 100, sortBy: 'title', sortOrder: 'asc' });
      setBooks(res.data);
      setQuantities((prev) => ({ ...prev, [bookId]: '' }));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="admin-page">
      <h1>Gerenciamento de estoque</h1>
      <p className="page-subtitle">Adicione exemplares ao estoque dos livros</p>
      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      {loading && <Loading />}
      {!loading && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Livro</th>
                <th>Total</th>
                <th>Disponível</th>
                <th>Adicionar</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.title}</td>
                  <td>{book.totalQuantity}</td>
                  <td>{book.availableQuantity}</td>
                  <td className="stock-input-cell">
                    <input
                      type="number"
                      min="1"
                      placeholder="Qtd"
                      value={quantities[book.id] || ''}
                      onChange={(e) =>
                        setQuantities((prev) => ({ ...prev, [book.id]: e.target.value }))
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleAddStock(book.id)}
                    >
                      Adicionar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

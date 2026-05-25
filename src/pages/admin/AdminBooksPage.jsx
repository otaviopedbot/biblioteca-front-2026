import { useCallback, useEffect, useState } from 'react';
import { Alert } from '../../components/Alert';
import { BookForm, bookToForm, getEmptyBookForm } from '../../components/BookForm';
import { EmptyState } from '../../components/EmptyState';
import { Loading } from '../../components/Loading';
import { Pagination } from '../../components/Pagination';
import { bookService } from '../../services/bookService';
import { getErrorMessage } from '../../services/api';

export function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState(getEmptyBookForm());
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await bookService.list({ page, limit: 10, sortBy: 'title', sortOrder: 'asc' });
      setBooks(res.data);
      setMeta(res.meta);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const resetForm = () => {
    setForm(getEmptyBookForm());
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    const payload = {
      ...form,
      description: form.description || null,
      imageUrl: form.imageUrl || null,
    };
    try {
      if (editingId) {
        await bookService.update(editingId, payload);
        setSuccess('Livro atualizado!');
      } else {
        await bookService.create(payload);
        setSuccess('Livro cadastrado!');
      }
      resetForm();
      await loadBooks();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (book) => {
    setEditingId(book.id);
    setForm(bookToForm(book));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remover este livro permanentemente?')) return;
    try {
      await bookService.remove(id);
      setSuccess('Livro removido.');
      await loadBooks();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="admin-page">
      <h1>Gerenciamento de livros</h1>
      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      <section className="admin-panel">
        <h2>{editingId ? 'Editar livro' : 'Cadastrar novo livro'}</h2>
        {editingId && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetForm}>
            Cancelar edição
          </button>
        )}
        <BookForm
          form={form}
          onChange={setForm}
          onSubmit={handleSubmit}
          submitLabel={editingId ? 'Atualizar livro' : 'Cadastrar livro'}
          loading={saving}
        />
      </section>

      <section className="admin-panel">
        <h2>Livros cadastrados</h2>
        {loading && <Loading />}
        {!loading && books.length === 0 && (
          <EmptyState title="Nenhum livro" description="Cadastre o primeiro livro acima." />
        )}
        {!loading && books.length > 0 && (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Autor</th>
                  <th>Estoque</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>
                      {book.availableQuantity}/{book.totalQuantity}
                    </td>
                    <td className="table-actions">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleEdit(book)}>
                        Editar
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(book.id)}>
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination meta={meta} onPageChange={setPage} />
          </div>
        )}
      </section>
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { BookCard } from '../components/BookCard';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { Pagination } from '../components/Pagination';
import { bookService } from '../services/bookService';
import { getErrorMessage } from '../services/api';

export function CatalogPage() {
  const [books, setBooks] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    page: 1,
    limit: 12,
    title: '',
    author: '',
    category: '',
    availableOnly: '',
    sortBy: 'title',
    sortOrder: 'asc',
  });

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { ...filters };
      if (!params.title) delete params.title;
      if (!params.author) delete params.author;
      if (!params.category) delete params.category;
      if (!params.availableOnly) delete params.availableOnly;

      const res = await bookService.list(params);
      setBooks(res.data);
      setMeta(res.meta);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value, page: 1 }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadBooks();
  };

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Catálogo de livros</h1>
        <p>Pesquise, filtre e encontre o próximo livro para alugar.</p>
      </div>

      <form className="filters-bar" onSubmit={handleSearch}>
        <input
          name="title"
          placeholder="Buscar por título"
          value={filters.title}
          onChange={handleFilterChange}
        />
        <input
          name="author"
          placeholder="Buscar por autor"
          value={filters.author}
          onChange={handleFilterChange}
        />
        <input
          name="category"
          placeholder="Categoria"
          value={filters.category}
          onChange={handleFilterChange}
        />
        <select name="availableOnly" value={filters.availableOnly} onChange={handleFilterChange}>
          <option value="">Todos</option>
          <option value="true">Somente disponíveis</option>
          <option value="false">Indisponíveis</option>
        </select>
        <select name="sortBy" value={filters.sortBy} onChange={handleFilterChange}>
          <option value="title">Título</option>
          <option value="author">Autor</option>
          <option value="createdAt">Mais recentes</option>
          <option value="availableQuantity">Disponibilidade</option>
        </select>
        <select name="sortOrder" value={filters.sortOrder} onChange={handleFilterChange}>
          <option value="asc">Crescente</option>
          <option value="desc">Decrescente</option>
        </select>
        <button type="submit" className="btn btn-primary">
          Buscar
        </button>
      </form>

      {loading && <Loading label="Buscando livros..." />}
      {error && <p className="text-error">{error}</p>}

      {!loading && !error && books.length === 0 && (
        <EmptyState
          title="Nenhum livro encontrado"
          description="Tente ajustar os filtros de busca."
        />
      )}

      {!loading && !error && books.length > 0 && (
        <>
          <div className="book-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Pagination meta={meta} onPageChange={(page) => setFilters((p) => ({ ...p, page }))} />
        </>
      )}
    </div>
  );
}

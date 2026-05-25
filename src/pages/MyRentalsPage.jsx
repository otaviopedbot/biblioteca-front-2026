import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { Pagination } from '../components/Pagination';
import { rentalService } from '../services/rentalService';
import { getErrorMessage } from '../services/api';

const STATUS_LABELS = {
  ACTIVE: 'Ativo',
  RETURNED: 'Devolvido',
  LATE: 'Atrasado',
  CANCELED: 'Cancelado',
};

const STATUS_CLASS = {
  ACTIVE: 'badge-success',
  RETURNED: 'badge-muted',
  LATE: 'badge-warning',
  CANCELED: 'badge-muted',
};

export function MyRentalsPage() {
  const [rentals, setRentals] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState(null);

  const loadRentals = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 10 };
      if (statusFilter) params.status = statusFilter;
      const res = await rentalService.listMine(params);
      setRentals(res.data);
      setMeta(res.meta);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    loadRentals();
  }, [loadRentals]);

  const handleReturn = async (id) => {
    setActionId(id);
    try {
      await rentalService.returnRental(id);
      await loadRentals();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancelar este aluguel? Só é possível nas primeiras 24h.')) return;
    setActionId(id);
    try {
      await rentalService.cancel(id);
      await loadRentals();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Meus aluguéis</h1>
        <p>Acompanhe livros alugados, devoluções e cancelamentos.</p>
      </div>

      <div className="filters-inline">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">Todos os status</option>
          <option value="ACTIVE">Ativos</option>
          <option value="RETURNED">Devolvidos</option>
          <option value="LATE">Atrasados</option>
          <option value="CANCELED">Cancelados</option>
        </select>
      </div>

      {error && <p className="text-error">{error}</p>}
      {loading && <Loading label="Carregando aluguéis..." />}

      {!loading && rentals.length === 0 && (
        <EmptyState
          title="Nenhum aluguel encontrado"
          description="Explore o catálogo e alugue seu primeiro livro."
          action={
            <Link to="/catalogo" className="btn btn-primary">
              Ver catálogo
            </Link>
          }
        />
      )}

      {!loading && rentals.length > 0 && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Livro</th>
                <th>Alugado em</th>
                <th>Vencimento</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {rentals.map((rental) => (
                <tr key={rental.id}>
                  <td>
                    <Link to={`/livros/${rental.book?.id}`}>{rental.book?.title}</Link>
                  </td>
                  <td>{new Date(rental.rentedAt).toLocaleDateString('pt-BR')}</td>
                  <td>{new Date(rental.dueDate).toLocaleDateString('pt-BR')}</td>
                  <td>
                    <span className={`badge ${STATUS_CLASS[rental.status] || ''}`}>
                      {STATUS_LABELS[rental.status] || rental.status}
                    </span>
                  </td>
                  <td className="table-actions">
                    {(rental.status === 'ACTIVE' || rental.status === 'LATE') && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={actionId === rental.id}
                        onClick={() => handleReturn(rental.id)}
                      >
                        Devolver
                      </button>
                    )}
                    {rental.status === 'ACTIVE' && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        disabled={actionId === rental.id}
                        onClick={() => handleCancel(rental.id)}
                      >
                        Cancelar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination meta={meta} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { Alert } from '../../components/Alert';
import { EmptyState } from '../../components/EmptyState';
import { Loading } from '../../components/Loading';
import { Pagination } from '../../components/Pagination';
import { rentalService } from '../../services/rentalService';
import { getErrorMessage } from '../../services/api';

const STATUS_LABELS = {
  ACTIVE: 'Ativo',
  RETURNED: 'Devolvido',
  LATE: 'Atrasado',
  CANCELED: 'Cancelado',
};

const ALL_STATUSES = ['ACTIVE', 'RETURNED', 'LATE', 'CANCELED'];

export function AdminRentalsPage() {
  const [rentals, setRentals] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadRentals = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 15 };
      if (statusFilter) params.status = statusFilter;
      const res = await rentalService.listAll(params);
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
    try {
      await rentalService.returnRental(id);
      setSuccess('Aluguel finalizado.');
      await loadRentals();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await rentalService.updateStatus(id, status);
      setSuccess('Status atualizado.');
      await loadRentals();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="admin-page">
      <h1>Gerenciamento de aluguéis</h1>
      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      <div className="filters-inline">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">Todos</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      {loading && <Loading />}
      {!loading && rentals.length === 0 && (
        <EmptyState title="Nenhum aluguel" description="Não há aluguéis com os filtros selecionados." />
      )}
      {!loading && rentals.length > 0 && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Livro</th>
                <th>Usuário</th>
                <th>Alugado</th>
                <th>Vencimento</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {rentals.map((rental) => (
                <tr key={rental.id}>
                  <td>{rental.book?.title}</td>
                  <td>{rental.user?.name}</td>
                  <td>{new Date(rental.rentedAt).toLocaleDateString('pt-BR')}</td>
                  <td>{new Date(rental.dueDate).toLocaleDateString('pt-BR')}</td>
                  <td>
                    <select
                      value={rental.status}
                      onChange={(e) => handleStatusChange(rental.id, e.target.value)}
                      className="status-select"
                    >
                      {ALL_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABELS[s]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="table-actions">
                    {(rental.status === 'ACTIVE' || rental.status === 'LATE') && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleReturn(rental.id)}
                      >
                        Devolver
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

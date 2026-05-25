import { useEffect, useState } from 'react';
import { Loading } from '../../components/Loading';
import { statsService } from '../../services/statsService';
import { getErrorMessage } from '../../services/api';

export function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    statsService
      .getDashboard()
      .then(setStats)
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading label="Carregando estatísticas..." />;
  if (error) return <p className="text-error">{error}</p>;

  const cards = [
    { label: 'Usuários', value: stats.totalUsers },
    { label: 'Livros', value: stats.totalBooks },
    { label: 'Aluguéis totais', value: stats.totalRentals },
    { label: 'Aluguéis ativos', value: stats.activeRentals },
    { label: 'Aluguéis atrasados', value: stats.lateRentals },
    { label: 'Estoque disponível', value: stats.availableStock },
  ];

  return (
    <div className="admin-page">
      <h1>Dashboard</h1>
      <p className="page-subtitle">Visão geral do sistema</p>
      <div className="stats-grid">
        {cards.map((card) => (
          <div key={card.label} className="stat-card">
            <span className="stat-value">{card.value}</span>
            <span className="stat-label">{card.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

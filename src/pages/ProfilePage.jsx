import { useAuth } from '../hooks/useAuth';

export function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Meu perfil</h1>
        <p>Informações da sua conta</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <dl className="profile-details">
          <div>
            <dt>Nome</dt>
            <dd>{user.name}</dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Perfil</dt>
            <dd>
              <span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-success'}`}>
                {user.role === 'ADMIN' ? 'Administrador' : 'Usuário'}
              </span>
            </dd>
          </div>
          <div>
            <dt>Membro desde</dt>
            <dd>{new Date(user.createdAt).toLocaleDateString('pt-BR')}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

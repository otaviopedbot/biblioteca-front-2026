import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">📚</span>
          Biblioteca Express
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Início
          </NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
          {isAuthenticated && (
            <>
              <NavLink to="/meus-alugueis">Meus aluguéis</NavLink>
              <NavLink to="/perfil">Perfil</NavLink>
            </>
          )}
          {isAdmin && (
            <NavLink to="/admin" className="nav-admin">
              Admin
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="user-greeting">Olá, {user?.name?.split(' ')[0]}</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleLogout}>
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Entrar
              </Link>
              <Link to="/registro" className="btn btn-primary btn-sm">
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

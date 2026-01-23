import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";

export default function Navbar() {
  const { isAuth, logout } = useAuth();
  const navigate = useNavigate();

  // ✅ avatar mock (igual referência)
  const avatarUrl =
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80";

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="topbar">
      <Link to="/" className="brand">
        &lt;M/&gt;
      </Link>

      <nav className="topnav">
        <NavLink to="/" className="topnav__link">
          Home
        </NavLink>
        <NavLink to="/posts" className="topnav__link">
          Artigos
        </NavLink>
      </nav>

      <div className="topbar__right">
        <button className="iconBtn" type="button" aria-label="Tema">
          ◐
        </button>

        <div className="divider" />

        {isAuth ? (
          <>
            <NavLink to="/my-posts" className="topnav__link">
              Dashboard
            </NavLink>

            <button className="topnav__link linkBtn" onClick={handleLogout}>
              Sair
            </button>

            <Link to="/settings" className="avatarLink" aria-label="Perfil">
              <img className="avatarImg" src={avatarUrl} alt="Avatar" />
            </Link>
          </>
        ) : (
          <>
            <NavLink to="/login" className="topnav__link">
              Entrar
            </NavLink>
            <NavLink to="/register" className="btn btn--primary">
              Cadastrar
            </NavLink>
          </>
        )}
      </div>
    </header>
  );
}

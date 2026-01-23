/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      navigate("/my-posts");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        "Não foi possível entrar. Verifique email e senha.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <main className="section">
        <div className="auth">
          <div className="auth__brand">&lt;M/&gt;</div>

          <h1 className="auth__title">Entrar na Plataforma</h1>
          <p className="auth__subtitle">
            Acesse sua conta para gerenciar seus artigos
          </p>

          <form className="auth__card" onSubmit={handleSubmit}>
            {error && <div className="alert">{error}</div>}

            <label className="field">
              <span className="field__label">Email</span>
              <input
                className="field__input"
                type="email"
                placeholder="exemplo@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <div className="fieldRow">
              <label className="field" style={{ flex: 1 }}>
                <span className="field__label">Senha</span>
                <input
                  className="field__input"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>

              <button
                type="button"
                className="linkButton"
                onClick={() => alert("Não implementado no case 🙂")}
                aria-label="Esqueceu a senha?"
              >
                Esqueceu a senha?
              </button>
            </div>

            <button
              className="btn btn--primary auth__submit"
              disabled={loading}
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>

            <div className="auth__divider" />

            <p className="auth__bottom">
              Não tem uma conta? <Link to="/register">Criar conta</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/axios";
import { useAuth } from "../contexts/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await api.post("/auth/register", { name, email, password });

      // auto-login após cadastro
      await login(email, password);

      navigate("/my-posts");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        "Não foi possível cadastrar. Tente outro email.";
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

          <h1 className="auth__title">Criar Conta</h1>
          <p className="auth__subtitle">
            Crie sua conta para publicar e gerenciar seus artigos
          </p>

          <form className="auth__card" onSubmit={handleSubmit}>
            {error && <div className="alert">{error}</div>}

            <label className="field">
              <span className="field__label">Nome</span>
              <input
                className="field__input"
                type="text"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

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

            <label className="field">
              <span className="field__label">Senha</span>
              <input
                className="field__input"
                type="password"
                placeholder="Crie uma senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </label>

            <button
              className="btn btn--primary auth__submit"
              disabled={loading}
            >
              {loading ? "Cadastrando..." : "Cadastrar"}
            </button>

            <div className="auth__divider" />

            <p className="auth__bottom">
              Já tem uma conta? <Link to="/login">Entrar</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}

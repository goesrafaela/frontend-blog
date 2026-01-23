/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/axios";

export default function PostCreate() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [bannerFile, setBannerFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const contentStats = useMemo(() => {
    const chars = content.length;
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 220)); // 220 wpm
    return { chars, words, minutes };
  }, [content]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("title", title);
      fd.append("content", content);
      if (bannerFile) fd.append("banner", bannerFile);

      await api.post("/posts", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/my-posts");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        "Não foi possível publicar. Verifique os campos e tente novamente.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <main className="section">
        <Link to="/my-posts" className="backlink">
          ← Voltar ao Dashboard
        </Link>

        <div className="formPage">
          <h1 className="formPage__title">Criar Novo Artigo</h1>
          <p className="formPage__subtitle">
            Compartilhe seu conhecimento com a comunidade
          </p>

          <form className="formCard" onSubmit={handleSubmit}>
            {error && <div className="alert">{error}</div>}

            <label className="field">
              <span className="field__label">Título do Artigo *</span>
              <input
                className="field__input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: O Futuro da Inteligência Artificial em 2025"
                required
              />
            </label>

            {/* Se quiser ter resumo/categoria/tags iguais ao print, a gente adiciona depois.
                Como seu backend hoje só exige title/content, vamos manter simples e funcional. */}

            <label className="field">
              <span className="field__label">Imagem de Capa (banner)</span>
              <input
                className="field__input"
                type="file"
                accept="image/*"
                onChange={(e) => setBannerFile(e.target.files?.[0] ?? null)}
              />
              {bannerFile && (
                <div className="hint">
                  Arquivo selecionado: <span>{bannerFile.name}</span>
                </div>
              )}
            </label>

            <label className="field">
              <span className="field__label">Conteúdo do Artigo *</span>
              <textarea
                className="field__textarea"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escreva o conteúdo do seu artigo..."
                required
              />
              <div className="formMeta">
                <span className="muted">{contentStats.chars} caracteres</span>
                <span className="muted">•</span>
                <span className="muted">{contentStats.words} palavras</span>
                <span className="muted">•</span>
                <span className="muted">
                  {contentStats.minutes} min de leitura
                </span>
              </div>
            </label>

            <div className="formActions">
              <button className="btn btn--primary btn--wide" disabled={loading}>
                {loading ? "Publicando..." : "Publicar Artigo"}
              </button>

              <Link to="/my-posts" className="btn btn--outline">
                Cancelar
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

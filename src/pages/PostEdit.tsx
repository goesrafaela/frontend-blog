/* eslint-disable no-unsafe-finally */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api/axios";

type Post = {
  id: number;
  title: string;
  content: string;
  banner: string | null;
  author_id?: number;
};

export default function PostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loadingPage, setLoadingPage] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [currentBanner, setCurrentBanner] = useState<string | null>(null);
  const [newBannerFile, setNewBannerFile] = useState<File | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  const contentStats = useMemo(() => {
    const chars = content.length;
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 220));
    return { chars, words, minutes };
  }, [content]);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoadingPage(true);
        setError(null);

        const { data } = await api.get<Post>(`/posts/${id}`);
        if (!alive) return;

        setTitle(data.title ?? "");
        setContent(data.content ?? "");
        setCurrentBanner(data.banner ?? null);
        setNotFound(false);
      } catch (err: any) {
        if (!alive) return;

        if (err?.response?.status === 404) setNotFound(true);
        else setError("Não foi possível carregar o artigo.");
      } finally {
        if (!alive) return;
        setLoadingPage(false);
      }
    }

    if (id) load();

    return () => {
      alive = false;
    };
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!id) return;

    setError(null);
    setSaving(true);

    try {
      const fd = new FormData();

      fd.append("title", title);
      fd.append("content", content);
      if (newBannerFile) fd.append("banner", newBannerFile);

      await api.put(`/posts/${id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/my-posts");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        "Não foi possível salvar. Verifique os campos e tente novamente.";
      setError(msg);
    } finally {
      setSaving(false);
    }
  }

  if (loadingPage) {
    return (
      <div className="page">
        <main className="section">
          <div className="formPage">
            <h1 className="formPage__title">Editar Artigo</h1>
            <p className="muted">Carregando...</p>
          </div>
        </main>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="page">
        <main className="section">
          <Link to="/my-posts" className="backlink">
            ← Voltar ao Dashboard
          </Link>

          <div className="empty" style={{ marginTop: 16 }}>
            <p>Artigo não encontrado.</p>
            <Link to="/my-posts" className="btn btn--primary">
              Voltar
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page">
      <main className="section">
        <Link to="/my-posts" className="backlink">
          ← Voltar ao Dashboard
        </Link>

        <div className="formPage">
          <h1 className="formPage__title">Editar Artigo</h1>
          <p className="formPage__subtitle">
            Atualize as informações do seu artigo
          </p>

          <form className="formCard" onSubmit={handleSubmit}>
            {error && <div className="alert">{error}</div>}

            <label className="field">
              <span className="field__label">Título do Artigo *</span>
              <input
                className="field__input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label className="field">
              <span className="field__label">Imagem de Capa (banner)</span>
              <input
                className="field__input"
                type="file"
                accept="image/*"
                onChange={(e) => setNewBannerFile(e.target.files?.[0] ?? null)}
              />

              {newBannerFile ? (
                <div className="hint">
                  Novo arquivo selecionado: <span>{newBannerFile.name}</span>
                </div>
              ) : currentBanner ? (
                <div className="hint">
                  Banner atual: <span>{currentBanner}</span>
                </div>
              ) : (
                <div className="hint">Sem banner</div>
              )}

              {currentBanner && !newBannerFile ? (
                <div className="bannerPreview">
                  <img src={currentBanner} alt="" />
                </div>
              ) : null}
            </label>

            <label className="field">
              <span className="field__label">Conteúdo do Artigo *</span>
              <textarea
                className="field__textarea"
                value={content}
                onChange={(e) => setContent(e.target.value)}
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
              <button className="btn btn--primary btn--wide" disabled={saving}>
                {saving ? "Salvando..." : "Salvar Alterações"}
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

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type Props = {
  mode: "create" | "edit";
  initialTitle?: string;
  initialContent?: string;
  initialBanner?: string | null;

  onSubmit: (data: {
    title: string;
    content: string;
    bannerFile: File | null;
  }) => Promise<void>;

  submitLabel?: string; // opcional
  backTo?: string; // ex: "/my-posts"
};

export default function PostForm({
  mode,
  initialTitle = "",
  initialContent = "",
  initialBanner = null,
  onSubmit,
  submitLabel,
  backTo = "/my-posts",
}: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const contentStats = useMemo(() => {
    const chars = content.length;
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 220));
    return { chars, words, minutes };
  }, [content]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      await onSubmit({ title, content, bannerFile });
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        "Não foi possível salvar. Verifique os campos e tente novamente.";
      setError(msg);
    } finally {
      setSaving(false);
    }
  }

  const titleText = mode === "create" ? "Criar Novo Artigo" : "Editar Artigo";
  const subtitleText =
    mode === "create"
      ? "Compartilhe seu conhecimento com a comunidade"
      : "Atualize as informações do seu artigo";

  const primaryLabel =
    submitLabel ||
    (mode === "create" ? "Publicar Artigo" : "Salvar Alterações");

  return (
    <div className="formPage">
      <h1 className="formPage__title">{titleText}</h1>
      <p className="formPage__subtitle">{subtitleText}</p>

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

        <label className="field">
          <span className="field__label">Imagem de Capa (banner)</span>
          <input
            className="field__input"
            type="file"
            accept="image/*"
            onChange={(e) => setBannerFile(e.target.files?.[0] ?? null)}
          />

          {bannerFile ? (
            <div className="hint">
              Novo arquivo: <span>{bannerFile.name}</span>
            </div>
          ) : initialBanner ? (
            <div className="hint">
              Banner atual: <span>{initialBanner}</span>
            </div>
          ) : (
            <div className="hint">Sem banner</div>
          )}

          {initialBanner && !bannerFile ? (
            <div className="bannerPreview">
              <img src={initialBanner} alt="" />
            </div>
          ) : null}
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
            <span className="muted">{contentStats.minutes} min de leitura</span>
          </div>
        </label>

        <div className="formActions">
          <button className="btn btn--primary btn--wide" disabled={saving}>
            {saving ? "Salvando..." : primaryLabel}
          </button>

          <Link to={backTo} className="btn btn--outline">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}

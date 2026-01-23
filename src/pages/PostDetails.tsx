/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unsafe-finally */
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api/axios";
import { useAuth } from "../contexts/useAuth";

type Post = {
  id: number;
  title: string;
  content: string;
  banner: string | null;
  updated_at: string;
  author_id?: number;
  author_name?: string;
};

function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("pt-BR");
}

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuth } = useAuth();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  const canEdit = isAuth && post?.author_id && user?.id === post.author_id;

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        const { data } = await api.get<Post>(`/posts/${id}`);
        if (!alive) return;
        setPost(data);
      } catch {
        if (!alive) return;
        setPost(null);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    if (id) load();

    return () => {
      alive = false;
    };
  }, [id]);

  async function handleDelete() {
    if (!id) return;
    const ok = window.confirm("Tem certeza que deseja excluir este post?");
    if (!ok) return;

    try {
      await api.delete(`/posts/${id}`);
      navigate("/posts");
    } catch (e) {
      alert(
        "Não foi possível excluir. Verifique se você é o autor e está logado.",
      );
    }
  }

  if (loading) {
    return (
      <div className="page">
        <main className="section">
          <div className="detail detail--loading">
            <div className="detail__skeletonTitle" />
            <div className="detail__skeletonLine" />
            <div className="detail__skeletonLine" />
            <div className="detail__skeletonBanner" />
            <div className="detail__skeletonParagraph" />
          </div>
        </main>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="page">
        <main className="section">
          <Link to="/posts" className="backlink">
            ← Voltar aos Artigos
          </Link>
          <div className="empty" style={{ marginTop: 16 }}>
            <p>Post não encontrado.</p>
            <Link to="/posts" className="btn btn--primary">
              Ver artigos
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page">
      <main className="section">
        <Link to="/posts" className="backlink">
          ← Voltar aos Artigos
        </Link>

        <div className="detail">
          <div className="detail__tagRow">
            <span className="chip chip--orange">Desenvolvimento web</span>
          </div>

          <div className="detail__head">
            <h1 className="detail__title">{post.title}</h1>

            <p className="detail__subtitle">
              Explorando ideias e aprendizados sobre tecnologia.
            </p>

            <div className="detail__metaRow">
              <div className="detail__author">
                <div className="avatar" aria-hidden />
                <div>
                  <div className="detail__authorName">
                    {post.author_name || "Autor"}
                  </div>
                  <div className="detail__authorMeta">
                    <span>{formatDate(post.updated_at)}</span>
                    <span className="dot" />
                    <span>Atualizado</span>
                  </div>
                </div>
              </div>

              <div className="detail__actions">
                {canEdit && (
                  <>
                    <Link
                      to={`/posts/${post.id}/edit`}
                      className="btn btn--outline"
                    >
                      Editar
                    </Link>
                    <button onClick={handleDelete} className="btn btn--ghost">
                      Excluir
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {post.banner ? (
            <div className="detail__bannerWrap">
              <img className="detail__banner" src={post.banner} alt="" />
            </div>
          ) : null}

          <article className="detail__content">
            {post.content.split("\n").map((line, idx) => (
              <p key={idx} className="detail__p">
                {line}
              </p>
            ))}
          </article>

          {/* Comentários (mock por enquanto) */}
          <div className="detail__comments">
            <div className="detail__commentsHead">
              <h3 className="detail__commentsTitle">Comentários</h3>
              <span className="muted">
                ({isAuth ? "você pode comentar" : "faça login para comentar"})
              </span>
            </div>

            {!isAuth ? (
              <div className="commentBox">
                <p className="muted" style={{ margin: 0 }}>
                  Faça login para comentar
                </p>
                <Link to="/login" className="btn btn--primary">
                  Fazer login
                </Link>
              </div>
            ) : (
              <div className="commentBox">
                <p className="muted" style={{ margin: 0 }}>
                  (Extra) Comentários não implementados no backend ainda.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

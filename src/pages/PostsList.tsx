/* eslint-disable no-unsafe-finally */
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios";

type Post = {
  id: number;
  title: string;
  content: string;
  banner: string | null;
  updated_at: string;
  author_name?: string;
};

function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("pt-BR");
}

function clamp(text: string, max = 140) {
  const t = (text || "").trim();
  if (t.length <= max) return t;
  return t.slice(0, max).trimEnd() + "…";
}

export default function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        const { data } = await api.get<Post[]>("/posts");
        if (!alive) return;
        setPosts(data || []);
      } catch {
        if (!alive) return;
        setPosts([]);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q),
    );
  }, [posts, search]);

  return (
    <div className="page">
      <main>
        <section className="section">
          <div className="section__head">
            <div>
              <h1 className="section__title">Todos os Artigos</h1>
              <p className="section__subtitle">
                Explore nossa coleção completa de artigos técnicos
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
            <input
              className="input"
              placeholder="Buscar artigos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="grid">
              {Array.from({ length: 9 }).map((_, i) => (
                <div className="card card--skeleton" key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty">
              <p>Nenhum artigo encontrado.</p>
            </div>
          ) : (
            <div className="grid">
              {filtered.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/posts/${post.id}`} className="card">
      <div className="card__media">
        {post.banner ? (
          <img className="card__img" src={post.banner} alt="" />
        ) : (
          <div className="card__placeholder">
            <span>Lorem ipsum</span>
          </div>
        )}
      </div>

      <div className="card__body">
        <div className="card__meta">
          <span className="chip">Desenvolvimento web</span>
          <span className="dot" />
          <span className="muted">{formatDate(post.updated_at)}</span>
        </div>

        <h3 className="card__title">{post.title}</h3>
        <p className="card__text">{clamp(post.content, 120)}</p>

        <div className="card__footer">
          <span className="muted">{post.author_name || "Autor"}</span>
          <span className="muted">•</span>
          <span className="muted">Atualizado</span>
        </div>
      </div>
    </Link>
  );
}

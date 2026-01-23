import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios";
import { useAuth } from "../contexts/useAuth";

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

export default function Home() {
  const { user, logout, isAuth } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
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
        // eslint-disable-next-line no-unsafe-finally
        if (!alive) return;
        setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  const featured = useMemo(() => posts.slice(0, 3), [posts]);
  const recent = useMemo(() => posts.slice(0, 6), [posts]);

  return (
    <div className="page">
      <header className="nav">
        <div className="nav__inner">
          <Link to="/" className="brand" aria-label="Home">
            <span className="brand__mark">&lt;M/&gt;</span>
          </Link>

          <nav className="menu">
            <Link to="/" className="menu__link">
              Home
            </Link>
            <Link to="/posts" className="menu__link">
              Artigos
            </Link>

            <div className="menu__divider" />

            {!isAuth ? (
              <>
                <Link to="/login" className="menu__link">
                  Entrar
                </Link>
                <Link to="/register" className="btn btn--primary">
                  Cadastrar
                </Link>
              </>
            ) : (
              <>
                <span className="menu__user" title={user?.email}>
                  {user?.name}
                </span>
                <button className="btn btn--ghost" onClick={logout}>
                  Sair
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__inner">
            <h1 className="hero__title">
              Explore o Futuro da <span className="accent">Tecnologia</span>
            </h1>
            <p className="hero__subtitle">
              Artigos sobre IA, desenvolvimento, DevOps e as últimas tendências
              tecnológicas
            </p>

            <div className="hero__actions">
              <Link to="/posts" className="btn btn--primary btn--lg">
                Explorar Artigos
              </Link>

              <Link
                to={isAuth ? "/posts/new" : "/login"}
                className="btn btn--outline btn--lg"
              >
                Começar a Escrever
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section__head">
            <div>
              <h2 className="section__title">Artigos em Destaque</h2>
              <p className="section__subtitle">
                Os melhores conteúdos selecionados para você
              </p>
            </div>

            <Link to="/posts" className="section__link">
              Ver todos →
            </Link>
          </div>

          {loading ? (
            <div className="grid">
              {Array.from({ length: 3 }).map((_, i) => (
                <div className="card card--skeleton" key={i} />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="empty">
              <p>Nenhum artigo ainda. Crie o primeiro 😊</p>
              <Link
                to={isAuth ? "/posts/new" : "/login"}
                className="btn btn--primary"
              >
                Criar artigo
              </Link>
            </div>
          ) : (
            <div className="grid">
              {featured.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <div className="section__head">
            <div>
              <h2 className="section__title">Artigos Recentes</h2>
              <p className="section__subtitle">
                Conteúdo recente da comunidade
              </p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid--2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div className="card card--skeleton" key={i} />
              ))}
            </div>
          ) : recent.length === 0 ? null : (
            <div className="grid grid--2">
              {recent.map((p) => (
                <PostCard key={p.id} post={p} compact />
              ))}
            </div>
          )}
        </section>

        <section className="cta">
          <div className="cta__inner">
            <h3 className="cta__title">Compartilhe Seu Conhecimento</h3>
            <p className="cta__text">
              Junte-se à nossa comunidade de escritores e compartilhe suas
              experiências e conhecimentos em tecnologia.
            </p>
            <Link
              to={isAuth ? "/posts/new" : "/register"}
              className="btn btn--primary"
            >
              Criar Conta Gratuita
            </Link>
          </div>
        </section>

        <footer className="footer">
          <div className="footer__inner">
            <div className="footer__brand">
              <div className="brand__mark">&lt;M/&gt;</div>
              <p className="footer__text">
                Seu portal de tecnologia com artigos, tutoriais e novidades do
                mundo tech.
              </p>
            </div>

            <div className="footer__cols">
              <div className="footer__col">
                <h4 className="footer__title">Navegação</h4>
                <Link to="/" className="footer__link">
                  Home
                </Link>
                <Link to="/posts" className="footer__link">
                  Artigos
                </Link>
                <Link to="/my-posts" className="footer__link">
                  Dashboard
                </Link>
              </div>

              <div className="footer__col">
                <h4 className="footer__title">Conta</h4>
                {!isAuth ? (
                  <>
                    <Link to="/login" className="footer__link">
                      Entrar
                    </Link>
                    <Link to="/register" className="footer__link">
                      Cadastrar
                    </Link>
                  </>
                ) : (
                  <button
                    className="footer__link footer__button"
                    onClick={logout}
                  >
                    Sair
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>
              © {new Date().getFullYear()} TechBlog. Todos os direitos
              reservados.
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}

function PostCard({ post, compact }: { post: Post; compact?: boolean }) {
  const banner = post.banner || "";

  return (
    <Link
      to={`/posts/${post.id}`}
      className={`card ${compact ? "card--compact" : ""}`}
    >
      <div className="card__media">
        {banner ? (
          <img className="card__img" src={banner} alt="" />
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
        {!compact && <p className="card__text">{clamp(post.content, 150)}</p>}
        {compact && <p className="card__text">{clamp(post.content, 90)}</p>}

        <div className="card__footer">
          <span className="muted">{post.author_name || "Autor"}</span>
          <span className="muted">•</span>
          <span className="muted">Atualizado</span>
        </div>
      </div>
    </Link>
  );
}

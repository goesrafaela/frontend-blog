import DashboardStats from "../components/DashboardStats";
import MyPostItem from "../components/MyPostItem";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios";
import { useAuth } from "../contexts/useAuth";
import DeleteModal from "../components/DeleteModal";

type Post = {
  id: number;
  title: string;
  content: string;
  banner: string | null;
  updated_at: string;
};

export default function MyPosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const [deleteId, setDeleteId] = useState<number | null>(null);

  async function loadPosts() {
    try {
      const { data } = await api.get<Post[]>("/posts/me");
      setPosts(data || []);
    } finally {
      setLoading(false);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    await api.delete(`/posts/${deleteId}`);
    setPosts((prev) => prev.filter((p) => p.id !== deleteId));
    setDeleteId(null);
  }

  useEffect(() => {
    loadPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="page">
      <main className="section">
        {/* HEADER (igual referência) */}
        <div className="dashTop">
          <div className="dashTop__left">
            <h1 className="dashTop__title">Dashboard</h1>
            <p className="dashTop__subtitle">
              Bem-vindo de volta, {user?.name}!
            </p>
          </div>

          <div className="dashTop__right">
            <Link to="/settings" className="btn btn--outline">
              <span className="btnIcon" aria-hidden>
                ⚙
              </span>
              Configurações
            </Link>

            <Link to="/posts/new" className="btn btn--primary">
              <span className="btnIcon" aria-hidden>
                ＋
              </span>
              Novo Artigo
            </Link>
          </div>
        </div>

        {/* STATS (mock) */}
        <DashboardStats
          items={[
            { label: "Total de Artigos", value: posts.length, icon: "file" },
            { label: "Engajamento", value: 4, icon: "chat" },
            { label: "Curtidas", value: 20, icon: "heart" },
            { label: "Tempo médio de leitura", value: "8 min", icon: "clock" },
          ]}
        />

        {/* GRID */}
        <div className="dashGrid">
          <section className="dashCard">
            <div className="dashCard__head">
              <h2 className="dashCard__title">Meus Artigos</h2>
            </div>

            <div className="dashCard__body">
              {loading ? (
                <p className="muted">Carregando...</p>
              ) : posts.length === 0 ? (
                <p className="muted">Você ainda não publicou artigos.</p>
              ) : (
                <div className="myPostsList">
                  {posts.map((post) => (
                    <MyPostItem
                      key={post.id}
                      post={post}
                      onDelete={(id) => setDeleteId(id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="dashCard">
            <div className="dashCard__head">
              <h2 className="dashCard__title">Atividade Recente</h2>
            </div>

            <div className="dashCard__body">
              <div className="activity">
                <ActivityItem />
                <ActivityItem />
                <ActivityItem />
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* MODAL DELETE */}
      {deleteId && (
        <DeleteModal
          onCancel={() => setDeleteId(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}

function ActivityItem() {
  return (
    <div className="activityItem">
      <div className="activityAvatar" aria-hidden />
      <div className="activityText">
        <div className="activityLine">
          <strong>Marie Smith</strong>
          <span className="muted"> comentou em </span>
          <span className="activityTitle">
            O Futuro da Inteligência Artificial em 2025
          </span>
        </div>
        <div className="activityMeta muted">5 min atrás</div>
      </div>
    </div>
  );
}

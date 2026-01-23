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
      setPosts(data);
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
  }, []);

  return (
    <div className="page">
      <main className="section">
        {/* Header */}
        <div className="dashboardHead">
          <div>
            <h1 className="pageTitle">Dashboard</h1>
            <p className="pageSubtitle">Bem-vindo de volta, {user?.name}!</p>
          </div>

          <Link to="/posts/new" className="btn btn--primary">
            + Novo Artigo
          </Link>
        </div>

        {/* Métricas (mock) */}
        <DashboardStats
          items={[
            { label: "Total de Artigos", value: posts.length, icon: "file" },
            { label: "Engajamento", value: 4, icon: "chat" },
            { label: "Curtidas", value: 20, icon: "heart" },
            { label: "Tempo médio de leitura", value: "8 min", icon: "clock" },
          ]}
        />

        {/* Conteúdo */}
        <div className="dashboardGrid">
          <section className="card card--list">
            <h2 className="cardTitle">Meus Artigos</h2>

            {loading ? (
              <p className="muted">Carregando...</p>
            ) : posts.length === 0 ? (
              <p className="muted">Você ainda não publicou artigos.</p>
            ) : (
              posts.map((post) => (
                <MyPostItem
                  key={post.id}
                  post={post}
                  onDelete={(id) => setDeleteId(id)}
                />
              ))
            )}
          </section>

          {/* Atividade recente (mock visual) */}
          <section className="card">
            <h2 className="cardTitle">Atividade Recente</h2>
            <p className="muted">Comentários recentes (mock)</p>
          </section>
        </div>
      </main>

      {/* Modal */}
      {deleteId && (
        <DeleteModal
          onCancel={() => setDeleteId(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}

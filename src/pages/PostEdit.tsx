/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PostForm from "../components/PostForm";
import { api } from "../api/axios";

type Post = {
  id: number;
  title: string;
  content: string;
  banner: string | null;
};

export default function PostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await api.get<Post>(`/posts/${id}`);
        setPost(data);
      } catch (err: any) {
        if (err?.response?.status === 404) setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="page">
        <main className="section">
          <p className="muted">Carregando...</p>
        </main>
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="page">
        <main className="section">
          <Link to="/my-posts" className="backlink">
            ← Voltar ao Dashboard
          </Link>
          <p className="muted" style={{ marginTop: 12 }}>
            Artigo não encontrado.
          </p>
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

        <PostForm
          mode="edit"
          initialTitle={post.title}
          initialContent={post.content}
          initialBanner={post.banner}
          onSubmit={async ({ title, content, bannerFile }) => {
            const fd = new FormData();
            fd.append("title", title);
            fd.append("content", content);
            if (bannerFile) fd.append("banner", bannerFile);

            await api.put(`/posts/${id}`, fd, {
              headers: { "Content-Type": "multipart/form-data" },
            });

            navigate("/my-posts");
          }}
        />
      </main>
    </div>
  );
}

import { Link, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { api } from "../api/axios";

export default function PostCreate() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <main className="section">
        <Link to="/my-posts" className="backlink">
          ← Voltar ao Dashboard
        </Link>

        <PostForm
          mode="create"
          onSubmit={async ({ title, content, bannerFile }) => {
            const fd = new FormData();
            fd.append("title", title);
            fd.append("content", content);
            if (bannerFile) fd.append("banner", bannerFile);

            await api.post("/posts", fd, {
              headers: { "Content-Type": "multipart/form-data" },
            });

            navigate("/my-posts");
          }}
        />
      </main>
    </div>
  );
}

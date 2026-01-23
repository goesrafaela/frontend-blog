import { Link } from "react-router-dom";

type Post = {
  id: number;
  title: string;
  content: string;
  banner: string | null;
  updated_at: string;
};

type Props = {
  post: Post;
  onDelete: (id: number) => void;
};

function clamp(text: string, max = 130) {
  const t = (text || "").trim();
  if (t.length <= max) return t;
  return t.slice(0, max).trimEnd() + "…";
}

export default function MyPostItem({ post, onDelete }: Props) {
  return (
    <div className="myPost">
      <div className="myPost__info">
        <div className="myPost__thumb">
          {post.banner ? (
            <img src={post.banner} alt="" />
          ) : (
            <div className="myPost__placeholder">Lorem</div>
          )}
        </div>

        <div className="myPost__text">
          <h3 className="myPost__title">{post.title}</h3>
          <p className="myPost__excerpt">{clamp(post.content, 140)}</p>
        </div>
      </div>

      <div className="myPost__actions">
        <Link to={`/posts/${post.id}/edit`} className="btn btn--outline">
          Editar
        </Link>

        <button className="btn btn--danger" onClick={() => onDelete(post.id)}>
          Excluir
        </button>
      </div>
    </div>
  );
}

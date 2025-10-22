import { Post } from "../types/Types";
import { useNavigate } from "react-router-dom";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: Props) {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        backgroundColor: "#fff",
      }}
    >
      <img
        src={post.thumbnail}
        alt={post.title}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />
      <h3>{post.title}</h3>
      <p>
        <strong>Tác giả:</strong> {post.author}
      </p>
      <p>
        <small>Ngày đăng: {post.date}</small>
      </p>
      <p>{post.content.slice(0, 100)}...</p>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
        <button onClick={handleDelete} style={{ color: "red" }}>
          Xóa
        </button>
      </div>
    </div>
  );
}

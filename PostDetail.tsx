import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../types/Types";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostDetail({ posts, onDelete }: Props) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));
  const navigate = useNavigate();

  if (!post) return <h2>Bài viết không tồn tại!</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <img src={post.thumbnail} alt={post.title} style={{ width: "100%", maxHeight: "300px", objectFit: "cover" }} />
      <p><strong>Tác giả:</strong> {post.author}</p>
      <p><strong>Ngày đăng:</strong> {post.date}</p>
      <p><strong>Thể loại:</strong> {post.category}</p>
      <p>{post.content}</p>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/")}>Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button
          onClick={() => {
            if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
              onDelete(post.id);
              navigate("/");
            }
          }}
          style={{ color: "red" }}
        >
          Xóa bài viết
        </button>
      </div>
    </div>
  );
}

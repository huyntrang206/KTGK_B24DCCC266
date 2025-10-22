import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { Post } from "../types/Types";

interface Props {
  posts: Post[];
  onUpdate: (post: Post) => void;
}

export default function PostEdit({ posts, onUpdate }: Props) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));
  const navigate = useNavigate();

  if (!post) return <h2>Bài viết không tồn tại!</h2>;

  const handleSubmit = (updatedPost: Post) => {
    onUpdate(updatedPost);
    alert("Cập nhật thành công!");
    navigate(`/posts/${updatedPost.id}`);
  };

  return <PostForm onSubmit={handleSubmit} initialData={post} />;
}

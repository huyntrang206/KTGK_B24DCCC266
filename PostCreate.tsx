import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { Post } from "../types";

interface Props {
  addPost: (post: Post) => void;
}

const PostCreate = ({ addPost }: Props) => {
  const navigate = useNavigate();

  const handleSubmit = (data: Omit<Post, "id" | "date">) => {
    const newPost: Post = {
      ...data,
      id: Date.now(), // tạo id tạm thời
      date: new Date().toLocaleDateString(), // ngày hiện tại
    };
    addPost(newPost);
    alert("Đăng bài thành công!");
    navigate("/"); // quay về trang chủ
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Viết bài mới</h2>
      <PostForm onSubmit={handleSubmit} onCancel={() => navigate("/")} />
    </div>
  );
};

export default PostCreate;

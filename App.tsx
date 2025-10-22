import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import PostList from "../components/PostList";
import PostForm from "../components/PostForm";
import PostDetail from "../pages/PostDetail";
import PostCreate from "./pages/PostCreate";

import PostEdit from "../pages/PostEdit";
import { useState } from "react";
import { Post } from "./Types";
import { initialPosts } from "./data";

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const addPost = (post: Post) => {
    setPosts([
      ...posts,
      { ...post, id: Date.now(), date: new Date().toISOString().split("T")[0] },
    ]);
    alert("Đăng bài thành công!");
  };

  const deletePost = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  const updatePost = (updated: Post) => {
    setPosts(posts.map((p) => (p.id === updated.id ? updated : p)));
    alert("Cập nhật thành công!");
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={deletePost} />} />
        <Route path="/create" element={<PostForm onSubmit={addPost} />} />
        <Route
          path="/posts/:id"
          element={<PostDetail posts={posts} onDelete={deletePost} />}
        />
        <Route
          path="/posts/edit/:id"
          element={<PostEdit posts={posts} onUpdate={updatePost} />}
        />
      </Routes>
    </Router>
  );
}

export default App;

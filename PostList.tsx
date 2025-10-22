import { useState } from "react";
import { Post } from "../types/Types";
import PostCard from "./PostCard";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostList({ posts, onDelete }: Props) {
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách bài viết ({filteredPosts.length})</h2>
      <input
        type="text"
        placeholder="Tìm theo tiêu đề..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "20px" }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

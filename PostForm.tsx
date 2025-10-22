import { useState, useEffect } from "react";
import { Post } from "../types/Types";

interface Props {
  onSubmit: (post: Post) => void;
  initialData?: Post;
}

export default function PostForm({ onSubmit, initialData }: Props) {
  const [form, setForm] = useState<Post>(
    initialData || {
      id: Date.now(),
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Khác",
      date: new Date().toISOString().split("T")[0],
    }
  );

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validate = () => {
    if (form.title.length < 10) return alert("Tiêu đề phải ít nhất 10 ký tự!");
    if (form.author.length < 3) return alert("Tên tác giả phải ít nhất 3 ký tự!");
    if (form.content.length < 50)
      return alert("Nội dung phải ít nhất 50 ký tự!");
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "20px" }}
    >
      <input name="title" placeholder="Tiêu đề" value={form.title} onChange={handleChange} required />
      <input name="author" placeholder="Tác giả" value={form.author} onChange={handleChange} required />
      <input name="thumbnail" placeholder="URL ảnh thumbnail" value={form.thumbnail} onChange={handleChange} />
      <textarea name="content" placeholder="Nội dung bài viết" rows={10} value={form.content} onChange={handleChange} required />
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>
      <button type="submit">{initialData ? "Cập nhật" : "Đăng bài"}</button>
    </form>
  );
}

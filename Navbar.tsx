import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        backgroundColor: "#007bff",
        padding: "10px 20px",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        📝 Blog Manager
      </h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "#ffeb3b" : "#fff",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          Trang chủ
        </NavLink>
        <button
          style={{
            background: "#fff",
            color: "#007bff",
            border: "none",
            padding: "6px 12px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/create")}
        >
          ✏️ Viết bài
        </button>
      </div>
    </nav>
  );
}

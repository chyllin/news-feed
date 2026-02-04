import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

// --- TYPES ---
interface Post {
  id: string;
  title: string;
  body: string;
  image?: string;
  status: "published" | "draft";
}

interface User {
  email: string;
  name: string;
  isAdmin?: boolean;
}

const Admin: React.FC = () => {
  const navigate = useNavigate();

  /* ---------- Sidebar navigation ---------- */
  const [activeTab, setActiveTab] = useState<"dashboard" | "posts" | "users">("dashboard");

  /* ---------- Posts CRUD ---------- */
  const [posts, setPosts] = useState<Post[]>([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  /* ---------- Users ---------- */
  const [users, setUsers] = useState<User[]>([]);

  /* ---------- Analytics ---------- */
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalPosts: 0,
    totalLogins: 0,
  });

  /* ---------- Load from localStorage ---------- */
  useEffect(() => {
    setPosts(JSON.parse(localStorage.getItem("adminPosts") || "[]"));
    setUsers(JSON.parse(localStorage.getItem("users") || "[]"));
    setAnalytics({
      totalUsers: JSON.parse(localStorage.getItem("users") || "[]").length + 1, // +1 seeded admin
      totalPosts: JSON.parse(localStorage.getItem("adminPosts") || "[]").length,
      totalLogins: Number(localStorage.getItem("loginCounter") || 0),
    });
  }, []);

  /* ---------- Logout ---------- */
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  /* ---------- Post CRUD helpers ---------- */
  const savePosts = (newPosts: Post[]) => {
    setPosts(newPosts);
    localStorage.setItem("adminPosts", JSON.stringify(newPosts));
  };

  const handleDeletePost = (id: string) => {
    savePosts(posts.filter(p => p.id !== id));
  };

  const handleSavePost = (post: Post) => {
    if (editingPost) {
      savePosts(posts.map(p => (p.id === post.id ? post : p)));
    } else {
      savePosts([...posts, { ...post, id: crypto.randomUUID() }]);
    }
    setShowPostForm(false);
    setEditingPost(null);
  };

  /* ---------- RENDER ---------- */
  const renderDashboard = () => (
    <div className="analytics">
      <h2>Analytics</h2>
      <div className="stat-cards">
        <div className="stat-card">👥 Users: {analytics.totalUsers}</div>
        <div className="stat-card">📝 Posts: {analytics.totalPosts}</div>
        <div className="stat-card">🔑 Logins: {analytics.totalLogins}</div>
      </div>
    </div>
  );

  const renderPosts = () => (
    <div>
      <h2>Content Management</h2>
      <button onClick={() => { setEditingPost(null); setShowPostForm(true); }}>
        + Add Post
      </button>

      {showPostForm && (
        <PostForm
          post={editingPost}
          onSave={handleSavePost}
          onCancel={() => setShowPostForm(false)}
        />
      )}

      <ul className="post-list">
        {posts.map(p => (
          <li key={p.id} className="post-item">
            <strong>{p.title}</strong> ({p.status})
            <button onClick={() => { setEditingPost(p); setShowPostForm(true); }}>✏️</button>
            <button onClick={() => handleDeletePost(p.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderUsers = () => (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map(u => (
          <li key={u.email}>{u.name} ({u.email}) {u.isAdmin && "👑"}</li>
        ))}
      </ul>
    </div>
  );

  return (
    
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h3>Admin Menu</h3>
        <nav>
          <button
            className={activeTab === "dashboard" ? "active" : ""}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={activeTab === "posts" ? "active" : ""}
            onClick={() => setActiveTab("posts")}
          >
            Posts
          </button>
          <button
            className={activeTab === "users" ? "active" : ""}
            onClick={() => setActiveTab("users")}
          >
            Users
          </button>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </aside>

      {/* Main panel */}
      <main className="admin-main">
        {activeTab === "dashboard" && renderDashboard()}
        {activeTab === "posts" && renderPosts()}
        {activeTab === "users" && renderUsers()}
      </main>
    </div>
    
  );
};

/* ---------- Reusable Post Form ---------- */
interface PostFormProps {
  post: Post | null;
  onSave: (p: Post) => void;
  onCancel: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ post, onSave, onCancel }) => {
  const [title, setTitle] = useState(post?.title || "");
  const [body, setBody] = useState(post?.body || "");
  const [image, setImage] = useState(post?.image || "");
  const [status, setStatus] = useState<"published" | "draft">(post?.status || "draft");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: post?.id || "", title, body, image, status });
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Body"
        value={body}
        onChange={e => setBody(e.target.value)}
        required
      />
      <input
        placeholder="Image URL (optional)"
        value={image}
        onChange={e => setImage(e.target.value)}
      />
      <select value={status} onChange={e => setStatus(e.target.value as any)}>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </select>
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
};

export default Admin;
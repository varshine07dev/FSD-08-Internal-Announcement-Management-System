
import { useState } from "react";
import "./App.css";

const API = "https://fsd-08-internal-announcement-management.onrender.com/api";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isPublished, setIsPublished] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function request(url, method = "GET", body = null, auth = token) {
    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(auth ? { Authorization: `Bearer ${auth}` } : {})
      }
    };

    if (body) options.body = JSON.stringify(body);

    const response = await fetch(`${API}${url}`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  }

  async function loadAnnouncements(currentUser = user, currentToken = token) {
    try {
      const url = currentUser.role === "ADMIN"
        ? "/announcements/admin/all"
        : "/announcements";

      const data = await request(url, "GET", null, currentToken);
      setAnnouncements(data.announcements || []);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleAuth(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const isRegister = page === "register";

      const data = await request(
        isRegister ? "/auth/register" : "/auth/login",
        "POST",
        isRegister
          ? { name, email, password }
          : { email, password },
        ""
      );

      if (isRegister) {
        setMessage("Registration successful! Please log in.");
        setPage("login");
        setPassword("");
      } else {
        setToken(data.token);
        setUser(data.user);
        await loadAnnouncements(data.user, data.token);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function saveAnnouncement(e) {
    e.preventDefault();
    setMessage("");

    try {
      const body = {
        title,
        description,
        expiryDate,
        isPublished
      };

      if (editingId) {
        await request(`/announcements/${editingId}`, "PUT", body);
        setMessage("Announcement updated successfully!");
      } else {
        await request("/announcements", "POST", body);
        setMessage("Announcement created successfully!");
      }

      resetForm();
      await loadAnnouncements();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editAnnouncement(item) {
    setEditingId(item._id);
    setTitle(item.title);
    setDescription(item.description);
    setExpiryDate(new Date(item.expiryDate).toISOString().slice(0, 10));
    setIsPublished(item.isPublished);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setTitle("");
    setDescription("");
    setExpiryDate("");
    setIsPublished(true);
    setEditingId(null);
  }

  async function deleteAnnouncement(id) {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;

    try {
      await request(`/announcements/${id}`, "DELETE");
      setMessage("Announcement deleted successfully!");
      await loadAnnouncements();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function logout() {
    setUser(null);
    setToken("");
    setAnnouncements([]);
    setPage("login");
    setPassword("");
    setMessage("");
    resetForm();
  }

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="brand-icon">A</div>
          <h1>AnnounceHub</h1>
          <p className="subtitle">Internal Announcement Management System</p>

          <div className="tabs">
            <button className={page === "login" ? "active" : ""}
              onClick={() => { setPage("login"); setMessage(""); }}>
              Login
            </button>
            <button className={page === "register" ? "active" : ""}
              onClick={() => { setPage("register"); setMessage(""); }}>
              Register
            </button>
          </div>

          <form onSubmit={handleAuth}>
            {page === "register" && (
              <label>
                Full Name
                <input value={name} onChange={e => setName(e.target.value)}
                  placeholder="Enter your name" required />
              </label>
            )}

            <label>
              Email Address
              <input type="email" value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email" required />
            </label>

            <label>
              Password
              <input type="password" value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password" required />
            </label>

            <button className="primary-btn" disabled={loading}>
              {loading ? "Please wait..." : page === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {message && <p className="message">{message}</p>}
          <p className="small-note">Secure access for employees and administrators</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon small">A</span>
          <span>AnnounceHub</span>
        </div>
        <div className="user-info">
          <span>{user.name} · {user.role}</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="content">
        <div className="welcome">
          <div>
            <p className="eyebrow">{user.role} DASHBOARD</p>
            <h1>Welcome, {user.name}!</h1>
            <p>Stay updated with the latest announcements.</p>
          </div>
          <div className="announcement-count">
            <strong>{announcements.length}</strong>
            <span>Announcements</span>
          </div>
        </div>

        {message && <p className="message">{message}</p>}

        {user.role === "ADMIN" && (
          <section className="panel">
            <h2>{editingId ? "Edit Announcement" : "Create Announcement"}</h2>
            <form onSubmit={saveAnnouncement} className="announcement-form">
              <label>
                Announcement Title
                <input value={title} onChange={e => setTitle(e.target.value)}
                  placeholder="Enter announcement title" required />
              </label>

              <label>
                Description
                <textarea value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Write announcement details..." required />
              </label>

              <label>
                Expiry Date
                <input type="date" value={expiryDate}
                  onChange={e => setExpiryDate(e.target.value)} required />
              </label>

              <label className="publish-option">
                <input type="checkbox" checked={isPublished}
                  onChange={e => setIsPublished(e.target.checked)} />
                Publish announcement
              </label>

              <div className="form-actions">
                <button className="primary-btn">
                  {editingId ? "Save Changes" : "Publish Announcement"}
                </button>
                {editingId && (
                  <button type="button" className="secondary-btn" onClick={resetForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>
        )}

        <section className="announcements-section">
          <div className="section-heading">
            <div>
              <h2>{user.role === "ADMIN" ? "Manage Announcements" : "Latest Announcements"}</h2>
              <p>{user.role === "ADMIN"
                ? "View and manage all announcements."
                : "Announcements published for employees."}</p>
            </div>
            <button className="secondary-btn" onClick={() => loadAnnouncements()}>
              Refresh
            </button>
          </div>

          {announcements.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✦</div>
              <h3>No announcements found</h3>
              <p>New announcements will appear here.</p>
            </div>
          ) : (
            <div className="announcement-grid">
              {announcements.map(item => (
                <article className="announcement-card" key={item._id}>
                  <div className="card-top">
                    <span className="tag">ANNOUNCEMENT</span>
                    {user.role === "ADMIN" && (
                      <span className={item.isPublished ? "status published" : "status hidden"}>
                        {item.isPublished ? "Published" : "Hidden"}
                      </span>
                    )}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="card-footer">
                    <span>Expires: {new Date(item.expiryDate).toLocaleDateString()}</span>
                  </div>

                  {user.role === "ADMIN" && (
                    <div className="card-actions">
                      <button className="edit-btn" onClick={() => editAnnouncement(item)}>
                        Edit
                      </button>
                      <button className="delete-btn"
                        onClick={() => deleteAnnouncement(item._id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

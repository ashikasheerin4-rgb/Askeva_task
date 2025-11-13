import React, { useState, useEffect } from "react";
import { register as apiRegister, login as apiLogin } from "./api";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load saved user if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    if (token && userStr) setUser(JSON.parse(userStr));
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const switchTab = (tab) => setActiveTab(tab);

  // Register handler
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    const data = await apiRegister({ name, email, password });
    setLoading(false);
    if (data?.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      closeModal();
    } else {
      alert(data.msg || "Registration failed");
    }
  };

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    const data = await apiLogin({ email, password });
    setLoading(false);
    if (data?.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      closeModal();
    } else {
      alert(data.msg || "Login failed");
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.logo}>MyWebsite</div>
        

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {user ? (
            <>
              <span>Welcome, {user.name}</span>
              <button onClick={handleLogout} style={styles.signInBtn}>
                Logout
              </button>
            </>
          ) : (
            <button onClick={openModal} style={styles.signInBtn}>
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Auth Modal */}
      {isModalOpen && (
        <div style={styles.modalOverlay} onClick={closeModal}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={closeModal} style={styles.closeBtn}>
              &times;
            </button>
            <div style={styles.tabs}>
              <button
                onClick={() => switchTab("login")}
                style={{
                  ...styles.tab,
                  ...(activeTab === "login" ? styles.activeTab : {}),
                }}
              >
                Login
              </button>
              <button
                onClick={() => switchTab("register")}
                style={{
                  ...styles.tab,
                  ...(activeTab === "register" ? styles.activeTab : {}),
                }}
              >
                Register
              </button>
            </div>

            {activeTab === "login" && (
              <form onSubmit={handleLogin} style={styles.formContainer}>
                <h2>Login</h2>
                <input
                  style={styles.input}
                  name="email"
                  type="text"
                  placeholder="Email"
                  required
                />
                <input
                  style={styles.input}
                  name="password"
                  type="password"
                  placeholder="Password"
                  required
                />
                <button style={styles.submitBtn} type="submit" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>
            )}

            {activeTab === "register" && (
              <form onSubmit={handleRegister} style={styles.formContainer}>
                <h2>Register</h2>
                <input
                  style={styles.input}
                  name="name"
                  type="text"
                  placeholder="Full Name"
                  required
                />
                <input
                  style={styles.input}
                  name="email"
                  type="email"
                  placeholder="Email"
                  required
                />
                <input
                  style={styles.input}
                  name="password"
                  type="password"
                  placeholder="Password"
                  required
                />
                <button style={styles.submitBtn} type="submit" disabled={loading}>
                  {loading ? "Registering..." : "Register"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  nav: {
    backgroundColor: "#0074ff",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 60px",
    height: "70px",
    position: "fixed",
    top: 0,
    left: 0,
    width: "95%",
    zIndex: 1000,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  

  logo: { fontSize: "1.5rem", fontWeight: "bold" },
  signInBtn: {
    backgroundColor: "white",
    color: "#ff0000ff",
    border: "none",
    borderRadius: "5px",
    padding: "8px 18px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  modalOverlay: {
    position: "fixed",
    zIndex: 2000,
    left: 0,
    top: 0,
    width: "100%",
    height: "100%",
    overflow: "auto",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "400px",
    maxWidth: "90%",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    top: "15px",
    right: "20px",
    fontSize: "24px",
    cursor: "pointer",
    color: "#666",
    border: "none",
    background: "none",
  },
  tabs: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  tab: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    border: "none",
    padding: "10px",
    cursor: "pointer",
    fontWeight: 600,
    color: "#333",
  },
  activeTab: {
    backgroundColor: "#0074ff",
    color: "white",
  },
  formContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "5px",
    fontSize: "1rem",
  },
  submitBtn: {
    backgroundColor: "#0074ff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

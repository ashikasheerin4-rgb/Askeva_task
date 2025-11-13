import React, { useState } from "react";

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const switchTab = (tab) => setActiveTab(tab);

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.logo}>MyWebsite</div>
        <ul style={styles.navLinks}>
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item} style={styles.navItem}>
              <a href="#" style={styles.navLink}>
                {item}
              </a>
            </li>
          ))}
        </ul>
        <button onClick={openModal} style={styles.signInBtn}>
          Sign In
        </button>
      </nav>

      {isModalOpen && (
        <div style={styles.modalOverlay} onClick={closeModal}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()} // prevent modal close on content click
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
              <div style={styles.formContainer}>
                <h2>Login</h2>
                <input style={styles.input} type="text" placeholder="Email" />
                <input
                  style={styles.input}
                  type="password"
                  placeholder="Password"
                />
                <button style={styles.submitBtn}>Login</button>
              </div>
            )}

            {activeTab === "register" && (
              <div style={styles.formContainer}>
                <h2>Register</h2>
                <input style={styles.input} type="text" placeholder="Full Name" />
                <input style={styles.input} type="email" placeholder="Email" />
                <input
                  style={styles.input}
                  type="password"
                  placeholder="Password"
                />
                <button style={styles.submitBtn}>Register</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// Styles object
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
    width: "100%",
    zIndex: 1000,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "30px",
    margin: 0,
    padding: 0,
  },
  navItem: {},
  navLink: {
    textDecoration: "none",
    color: "white",
    fontWeight: 600,
  },
  signInBtn: {
    backgroundColor: "white",
    color: "#0074ff",
    border: "none",
    borderRadius: "5px",
    padding: "8px 18px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s ease",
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
    transition: "0.3s",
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

import React from "react";

export default function Profile({ user }) {
  return (
    <div style={{ paddingTop: "100px", textAlign: "center" }}>
      <h1>Welcome, {user?.name} 👋</h1>
      <p>This is your profile page.</p>
    </div>
  );
}

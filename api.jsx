/*const API_BASE = process.env.REACT_APP_API_BASE || '';


export async function register({ name, email, password }) {
const res = await fetch(`${API_BASE}/api/auth/register`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ name, email, password }),
});
return res.json();
}


export async function login({ email, password }) {
const res = await fetch(`${API_BASE}/api/auth/login`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ email, password }),
});
return res.json();
}


export async function fetchMe(token) {
const res = await fetch(`${API_BASE}/api/me`, {
headers: { Authorization: `Bearer ${token}` },
});
return res.json();
}*/
// src/api.js
const API_URL = "http://localhost:5000/api/auth";

export async function register(userData) {
  try {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return { msg: "Network error" };
  }
}

export async function login(userData) {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return { msg: "Network error" };
  }
}

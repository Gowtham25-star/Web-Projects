import axios from 'axios';

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

// Signup API
export const signupUser = async (userData) => {
  return await API.post("/signup", userData);
};

// Login API
export const loginUser = async (loginData) => {
  return await API.post("/login", loginData);
};

// Dashboard API (protected route)
export const getDashboard = async (token) => {
  return await API.get("/dashboard", {
    headers: { Authorization: token }
  });
};

// Logout (handled client-side by removing token)
export const logoutUser = () => {
  localStorage.removeItem("token");
};

// src/api/axios.js

import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:8000/api",  // ✅ FastAPI backend adresi
  headers: {
    "Content-Type": "application/json",
  },
});

// Token'ı her isteğe ekle
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default instance;

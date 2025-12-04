import React, { useState } from "react";
import axios from "../services/axiosInstance";
import { useNavigate } from "react-router-dom";
import "../styles/auth-page.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/auth/login", formData);
      localStorage.setItem("token", res.data.access_token);
      alert("Giriş başarılı!");
      navigate("/dashboard");
    } catch (err) {
      alert("Giriş başarısız: " + (err.response?.data?.detail || "Sunucu hatası"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Giriş Yap</h2>
      <input
        type="email"
        name="email"
        placeholder="E-posta"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Şifre"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <button type="submit">Giriş</button>
    </form>
  );
};

export default Login;

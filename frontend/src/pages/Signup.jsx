import React, { useState } from "react";
import axios from "../services/axiosInstance";
import { useNavigate } from "react-router-dom";
import "../styles/auth-page.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/register", formData);
      alert("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...");
      navigate("/login");
    } catch (err) {
      alert(
        "Kayıt başarısız: " +
          (err.response?.data?.detail || "Sunucu hatası")
      );
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Kayıt Ol</h2>
      <input
        type="text"
        name="full_name"
        placeholder="Ad Soyad"
        value={formData.full_name}
        onChange={handleChange}
        required
      />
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
      <button type="submit">Kayıt Ol</button>
    </form>
  );
};

export default Signup;

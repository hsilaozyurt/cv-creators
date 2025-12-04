import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import styles from "../styles/interest.module.css";

const InterestForm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [interests, setInterests] = useState([]);
  const [formData, setFormData] = useState({ id: null, hobby: "" });
  const [editingId, setEditingId] = useState(null);


  useEffect(() => {
    const fetchInterests = async () => {
      try {
        const res = await api.get("/interest/");
        setInterests(res.data);
      } catch (err) {
        console.error("Hobiler alınamadı:", err);
        setInterests([]);
      }
    };
    fetchInterests();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, hobby: e.target.value });
  };

  // ✅ Ekleme ve Güncelleme
  const handleAddOrUpdate = async () => {
    if (!formData.hobby.trim()) {
      alert(t("form.fillAll"));
      return;
    }

    try {
      if (editingId !== null) {
        // Güncelleme
        await api.put(`/interest/${editingId}`, { hobby: formData.hobby });
        setInterests((prev) =>
          prev.map((item) =>
            item.id === editingId ? { ...item, hobby: formData.hobby } : item
          )
        );
      } else {
        // Yeni ekleme
        const res = await api.post("/interest/", { hobby: formData.hobby });
        setInterests((prev) => [...prev, res.data]);
      }

      setFormData({ id: null, hobby: "" });
      setEditingId(null);
    } catch (err) {
      console.error("Hobi kaydedilemedi:", err);
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditingId(item.id);
  };

  // ✅ Silme
  const handleDelete = async (id) => {
    try {
      await api.delete(`/interest/${id}`);
      setInterests((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) {
        setFormData({ id: null, hobby: "" });
        setEditingId(null);
      }
    } catch (err) {
      console.error("Hobi silinemedi:", err);
    }
  };

  const handleNextClick = () => {
    navigate("/template-select");
  };

  return (
    <div className={styles.interestContainer}>
      <div className={styles.interestHeader}>🎨 {t("interest")}</div>

      <div className={styles.inputGroup}>
        <label>{t("hobby")}</label>
        <input
          type="text"
          name="hobby"
          value={formData.hobby}
          onChange={handleChange}
          placeholder="e.g. Hiking"
        />
      </div>

      <div className={styles.buttonGroup}>
        
        <button className={styles.saveBtn} onClick={handleAddOrUpdate}>
          {t("save")}
        </button>
      </div>

  

      <ul className={styles.hobbyList}>
        {Array.isArray(interests) && interests.map((item) => (
          <li key={item.id}>
            {item.hobby}
            <button onClick={() => handleEdit(item)}>✏️</button>
            <button onClick={() => handleDelete(item.id)}>❌</button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "2rem", textAlign: "center" }}>
        <button className={styles.nextBtn} onClick={handleNextClick}>
          📄 {t("nextTemplate")}
        </button>
      </div>
    </div>
  );
};

export default InterestForm;

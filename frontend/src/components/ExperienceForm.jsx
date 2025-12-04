import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { useTranslation } from "react-i18next";
import InputField from "../components/common/InputField";
import DateInput from "../components/common/DatePicker";
import TextArea from "../components/common/TextArea";
import SubmitButtons from "../components/common/SubmitButtons";
import styles from "../styles/experience.module.css";

const ExperienceForm = ({ onNext }) => {
  const { t } = useTranslation();
  const [experiences, setExperiences] = useState([]);
  const [formData, setFormData] = useState(initialFormData());
  const [editingId, setEditingId] = useState(null);

  function initialFormData() {
    return {
      id: null,
      job_title: "",
      city: "",
      employer: "",
      start_date: "",
      end_date: "",
      description: "",
    };
  }

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const res = await api.get("/experience/");
      setExperiences(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Deneyimler alınamadı:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddOrUpdate = async () => {
    if (!formData.job_title || !formData.employer || !formData.start_date) {
      alert(t("form.fillAll"));
      return;
    }

    try {
      if (editingId !== null) {
        const res = await api.put(`/experience/${editingId}`, formData);
        setExperiences((prev) =>
          prev.map((exp) => (exp.id === editingId ? res.data : exp))
        );
        setEditingId(null);
      } else {
        const res = await api.post("/experience/", formData);
        setExperiences((prev) => [res.data, ...prev]);
      }
      setFormData(initialFormData());
    } catch (err) {
      console.error("Deneyim kaydedilemedi:", err);
    }
  };

  const handleEdit = (exp) => {
    setFormData({
      id: exp.id,
      job_title: exp.job_title,
      city: exp.city,
      employer: exp.employer,
      start_date: exp.start_date?.slice(0, 10) || "",
      end_date: exp.end_date?.slice(0, 10) || "",
      description: exp.description,
    });
    setEditingId(exp.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/experience/${id}`);
      setExperiences((prev) => prev.filter((exp) => exp.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setFormData(initialFormData());
      }
    } catch (err) {
      console.error("Deneyim silinemedi:", err);
    }
  };

  return (
    <div className={styles["experience-container"]}>
      <h2 className={styles["experience-header"]}>💼 {t("experience")}</h2>

      {experiences.map((exp) => (
        <div key={exp.id} className={styles["experience-preview"]}>
          <div className={styles["experience-header"]}>
            <div>
              <strong>{exp.job_title || t("jobTitle")}</strong>
              <div className={styles["experience-meta"]}>
                {exp.employer} — {exp.city}
              </div>
              <div className={styles["experience-dates"]}>
                {exp.start_date} - {exp.end_date || t("present")}
              </div>
            </div>
            <div className={styles["experience-actions"]}>
              <button onClick={() => handleEdit(exp)}>✏️</button>
              <button onClick={() => handleDelete(exp.id)}>❌</button>
            </div>
          </div>
        </div>
      ))}

      <div className={styles["experience-form"]}>
        <div className={styles["form-row"]}>
          <InputField
            name="job_title"
            label={t("jobTitle")}
            value={formData.job_title}
            onChange={handleChange}
          />
          <InputField
            name="city"
            label={t("city")}
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <InputField
          name="employer"
          label={t("employer")}
          value={formData.employer}
          onChange={handleChange}
          fullWidth
        />

        <div className={styles["form-row"]}>
          <DateInput
            name="start_date"
            label={t("startDate")}
            value={formData.start_date}
            onChange={handleChange}
          />
          <DateInput
            name="end_date"
            label={t("endDate")}
            value={formData.end_date}
            onChange={handleChange}
          />
        </div>

        <TextArea
          name="description"
          label={t("description")}
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <SubmitButtons onSave={handleAddOrUpdate} onNext={onNext} />
    </div>
  );
};

export default ExperienceForm;

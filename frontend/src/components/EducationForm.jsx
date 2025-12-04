import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/axios";
import InputField from "../components/common/InputField";
import SelectField from "../components/common/SelectField";
import TextArea from "../components/common/TextArea";
import SubmitButtons from "../components/common/SubmitButtons";
import styles from "./../styles/education.module.css";

const degreeOptions = [
  "Ilkokul", "Ortaokul", "Lise", "Önlisans", "Lisans", "Yüksek Lisans", "Master"
];

const monthOptions = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const EducationForm = ({ onNext }) => {
  const { t } = useTranslation();
  const [educations, setEducations] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialForm());

  function initialForm() {
    return {
      id: null,
      degree: "",
      department: "",
      city: "",
      school: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      description: ""
    };
  }

  const fetchEducations = async () => {
    try {
      const res = await api.get("/education/");
      setEducations(res.data || []);
    } catch (err) {
      console.error("Eğitim verisi alınamadı:", err);
    }
  };

  useEffect(() => {
    fetchEducations();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!formData.degree || !formData.school || !formData.startYear) {
      alert(t("form.fillAll"));
      return;
    }

    const payload = {
      degree: formData.degree,
      school: formData.school,
      city: formData.city,
      start_month: formData.startMonth,
      start_year: formData.startYear,
      end_month: formData.endMonth,
      end_year: formData.endYear,
      description: formData.description
    };

    try {
      if (editingId) {
        await api.put(`/education/${editingId}`, payload);
        setEducations((prev) =>
          prev.map((e) => (e.id === editingId ? { ...formData, id: editingId } : e))
        );
        setEditingId(null);
      } else {
        const res = await api.post("/education/", payload);
        setEducations((prev) => [res.data, ...prev]);
      }
      setFormData(initialForm());
    } catch (err) {
      console.error("Kayıt hatası:", err);
    }
  };

  const handleEdit = (edu) => {
    setEditingId(edu.id);
    setFormData({
      id: edu.id,
      degree: edu.degree,
      department: edu.department || "",
      city: edu.city || "",
      school: edu.school,
      startMonth: edu.start_month || "",
      startYear: edu.start_year || "",
      endMonth: edu.end_month || "",
      endYear: edu.end_year || "",
      description: edu.description || ""
    });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/education/${id}`);
      setEducations((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error("Silme hatası:", err);
    }
  };

  const showDepartment = ["Önlisans", "Lisans", "Yüksek Lisans", "Master"].includes(formData.degree);

  return (
    <div className={styles.educationContainer}>
      <h2>🎓 {t("education")}</h2>

      {educations.map((edu) => (
        <div key={edu.id} className={styles.educationPreview}>
          <div className={styles.educationHeader}>
            <div>
              <strong>{edu.degree}</strong>
              <div>{edu.school} — {edu.city}</div>
              <div>{edu.start_month} {edu.start_year} - {edu.end_month} {edu.end_year}</div>
                      {edu.department && <div><strong>Bölüm:</strong> {edu.department}</div>}
        {edu.description && <div><strong>Açıklama:</strong> {edu.description}</div>}
            </div>
            <div className={styles.educationActions}>
              <button onClick={() => handleEdit(edu)}>✏️</button>
              <button onClick={() => handleDelete(edu.id)}>❌</button>
            </div>
          </div>
        </div>
      ))}

      <div className={styles.educationForm}>
        <div className={styles.formRow}>
          <SelectField name="degree" label={t("degree")} value={formData.degree} options={degreeOptions} onChange={handleChange} />
          <InputField name="city" label={t("city")} value={formData.city} onChange={handleChange} />
        </div>

        {showDepartment && (
          <InputField name="department" label={t("department")} value={formData.department} onChange={handleChange} />
        )}

        <InputField name="school" label={t("school")} value={formData.school} onChange={handleChange} />

        <div className={styles.formRow}>
          <SelectField name="startMonth" label={t("startMonth")} value={formData.startMonth} options={monthOptions} onChange={handleChange} />
          <InputField name="startYear" label={t("startYear")} value={formData.startYear} onChange={handleChange} type="number" />
        </div>

        <div className={styles.formRow}>
          <SelectField name="endMonth" label={t("endMonth")} value={formData.endMonth} options={monthOptions} onChange={handleChange} />
          <InputField name="endYear" label={t("endYear")} value={formData.endYear} onChange={handleChange} type="number" />
        </div>

        <TextArea name="description" label={t("description")} value={formData.description} onChange={handleChange} />

        <SubmitButtons onSave={handleSave} onNext={onNext} />
      </div>
    </div>
  );
};

export default EducationForm;

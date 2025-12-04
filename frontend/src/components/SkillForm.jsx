import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

import SelectField from "./common/SelectField";
import SubmitButtons from "./common/SubmitButtons";

import styles from "../styles/skills.module.css";

const levelOptions = [
  { value: "", labelKey: "form.skillLevel" },
  { value: "Expert", labelKey: "expert" },
  { value: "Experienced", labelKey: "experienced" },
  { value: "Skillful", labelKey: "skillful" },
  { value: "Intermediate", labelKey: "intermediate" },
  { value: "Beginner", labelKey: "beginner" },
];

const SkillForm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]);
  const [skillOptions, setSkillOptions] = useState([]);
  const [formData, setFormData] = useState(initialSkill());
  const [editingId, setEditingId] = useState(null);

  function initialSkill() {
    return {
      id: null,
      name: "",
      level: ""
    };
  }

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await api.get("/skill/");
        setSkills(res.data);
      } catch (err) {
        console.error("Yetenekler alınamadı:", err);
      }
    };

    const fetchSkillSuggestions = async () => {
      try {
        const res = await api.get("/skill-suggestions/");
        setSkillOptions(res.data.map((item) => item.name));
      } catch (err) {
        console.error("Skill önerileri alınamadı:", err);
      }
    };

    fetchSkills();
    fetchSkillSuggestions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddOrUpdate = async (onSuccess) => {
    if (!formData.name || !formData.level) {
      alert(t("form.fillAll"));
      return;
    }

    try {
      if (editingId !== null) {
        const res = await api.put(`/skill/${editingId}`, formData);
        setSkills((prev) =>
          prev.map((skill) => (skill.id === editingId ? res.data : skill))
        );
        setEditingId(null);
      } else {
        const res = await api.post("/skill/", formData);
        setSkills((prev) => [res.data, ...prev]);
      }

      setFormData(initialSkill());

      if (onSuccess === "next") {
        navigate("/contact-info");
      }

    } catch (err) {
      console.error("Yetenek kaydedilemedi:", err);
    }
  };

  const handleEdit = (skill) => {
    setFormData(skill);
    setEditingId(skill.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/skill/${id}`);
      setSkills((prev) => prev.filter((s) => s.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setFormData(initialSkill());
      }
    } catch (err) {
      console.error("Yetenek silinemedi:", err);
    }
  };

  return (
    <div className={styles.skillContainer}>
      <div className={styles.skillHeader}>
        🖱️ <span>{t("skills")}</span>
      </div>

      <div className={styles.formRow}>
        <div className={styles.inputGroup}>
          <label>{t("form.skillName")}</label>
          <input
            list="skill-list"
            name="name"
            placeholder="e.g. Microsoft Word"
            value={formData.name}
            onChange={handleChange}
            className={styles.input} // destek için class veriyoruz
          />
          <datalist id="skill-list">
            {skillOptions.map((skill, i) => (
              <option key={i} value={skill} />
            ))}
          </datalist>
        </div>

        <div className={styles.inputGroup}>
          <SelectField
            label={t("form.skillLevel")}
            name="level"
            value={formData.level}
            onChange={handleChange}
            options={levelOptions.map((opt) => ({
              value: opt.value,
              label: t(opt.labelKey),
            }))}
          />
        </div>

        <div className={styles.buttonGroup}>
          {editingId !== null && (
            <button
              className={styles.deleteBtn}
              onClick={() => handleDelete(formData.id)}
            >
              🗑️ {t("delete")}
            </button>
          )}

          <SubmitButtons
            onSave={() => handleAddOrUpdate("save")}
            onNext={() => handleAddOrUpdate("next")}
          />
        </div>
      </div>

      <ul className={styles.skillList}>
        {skills.map((skill) => (
          <li key={skill.id}>
            <strong>{skill.name}</strong> — {t(skill.level.toLowerCase())}
            <button onClick={() => handleEdit(skill)}>✏️</button>
            <button onClick={() => handleDelete(skill.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillForm;

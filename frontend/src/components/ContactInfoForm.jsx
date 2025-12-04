import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next"; 
import styles from "../styles/contact.module.css";

const ContactInfoForm = ({ existingData = {}, onSave = () => {} }) => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    email: "",
    linkedin: "",
    instagram: "",
    twitter: "",
    github: "",
    website: "",
  });

  // existingData değiştiğinde formu güncelle (sonsuz döngüden kaçınarak)
  useEffect(() => {
    if (Object.keys(existingData).length > 0) {
      setFormData(existingData);
    }
  }, [JSON.stringify(existingData)]); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onSave(formData); 
  };

  return (
    <div className={styles.contactContainer}>
      <h2 className={styles.header}>📨 {t("contact")}</h2>

      <div className={styles.formRow}>
        <div className={styles.inputGroup}>
          <label>{t("contactEmail")}</label>
          <input name="email" value={formData.email || ""} onChange={handleChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>{t("linkedinLink")}</label>
          <input name="linkedin" value={formData.linkedin || ""} onChange={handleChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>{t("instagram")}</label>
          <input name="instagram" value={formData.instagram || ""} onChange={handleChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>{t("twitter")}</label>
          <input name="twitter" value={formData.twitter || ""} onChange={handleChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>GitHub</label>
          <input name="github" value={formData.github || ""} onChange={handleChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>Website</label>
          <input name="website" value={formData.website || ""} onChange={handleChange} />
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.saveBtn} onClick={handleSubmit}>
          💾 {t("save")}
        </button>
      </div>
    </div>
  );
};

export default ContactInfoForm;

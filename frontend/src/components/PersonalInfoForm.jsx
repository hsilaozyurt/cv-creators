import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import InputField from "../components/common/InputField";
import ImageUpload from "../components/common/ImageUpload";
import SubmitButtons from "../components/common/SubmitButtons";
import "./../styles/personal-info.css";

const PersonalInfoForm = ({ onSaveSuccess, onNext }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: null,
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    zipCode: "",
    city: "",
    photo: null,
    linkedin: "",
    birthDate: "",
  });

  const [showAdditional, setShowAdditional] = useState(false);
  const [successMessage, setSuccessMessage] = useState(""); // ✅ Yeni mesaj state'i

  useEffect(() => {
    const fetchPersonalInfo = async () => {
      try {
        const res = await axios.get("/personal-info/me");
        const data = res.data;
        setFormData({
          id: data.id || null,
          firstName: data.first_name || "",
          lastName: data.last_name || "",
          email: data.email || "",
          phone: data.phone_number || "",
          address: data.address || "",
          zipCode: data.zip_code || "",
          city: data.city || "",
          photo: null,
          linkedin: data.linkedin || "",
          birthDate: data.birth_date || "",
        });
      } catch (err) {
        console.warn("Kullanıcı bilgisi bulunamadı (yeni kullanıcı olabilir).");
      }
    };

    fetchPersonalInfo();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setFormData({ ...formData, photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = ["firstName", "lastName", "email"];
    for (let key of requiredFields) {
      if (!formData[key]) {
        alert(t("form.fillAll"));
        return;
      }
    }

    try {
      const payload = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone_number: formData.phone || null,
        address: formData.address || null,
        city: formData.city || null,
        zip_code: formData.zipCode || null,
        linkedin: formData.linkedin || null,
        birth_date: formData.birthDate || null,
      };

      if (formData.id) {
        await axios.put("/personal-info/update", payload);
      } else {
        const res = await axios.post("/personal-info/add", payload);
        setFormData((prev) => ({ ...prev, id: res.data.id }));
      }

      setSuccessMessage("✅ Bilgileriniz başarıyla kaydedildi."); // ✅ Mesajı göster
      setTimeout(() => setSuccessMessage(""), 4000); // ✅ 4 saniyede kaybolur

      if (onSaveSuccess) onSaveSuccess();
      if (onNext) onNext();
    } catch (error) {
      console.error("Kayıt hatası:", error);
      alert(t("form.saveError"));
    }
  };

  return (
    <form className="personal-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{t("personalDetails")}</h2>
      </div>

      {successMessage && (
        <div className="success-message">{successMessage}</div> // ✅ Mesaj kutusu
      )}

      <div className="form-grid">
        <ImageUpload
          name="photo"
          label={t("addPhoto")}
          onChange={handleChange}
        />

        <InputField
          name="firstName"
          label={t("firstName")}
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        <InputField
          name="lastName"
          label={t("lastName")}
          value={formData.lastName}
          onChange={handleChange}
          required
        />

        <InputField
          name="email"
          type="email"
          label={t("email")}
          value={formData.email}
          onChange={handleChange}
          required
        />

        <InputField
          name="phone"
          label={t("phone")}
          value={formData.phone}
          onChange={handleChange}
        />

        <InputField
          name="address"
          label={t("address")}
          value={formData.address}
          onChange={handleChange}
          fullWidth
        />

        <InputField
          name="zipCode"
          label={t("zipCode")}
          value={formData.zipCode}
          onChange={handleChange}
        />

        <InputField
          name="city"
          label={t("city")}
          value={formData.city}
          onChange={handleChange}
        />

        {showAdditional && (
          <>
            <InputField
              name="linkedin"
              label={t("linkedin")}
              value={formData.linkedin}
              onChange={handleChange}
              fullWidth
            />

            <InputField
              name="birthDate"
              type="date"
              label={t("birthDate")}
              value={formData.birthDate}
              onChange={handleChange}
            />
          </>
        )}
      </div>

      <button
        type="button"
        className="additional-btn"
        onClick={() => setShowAdditional(!showAdditional)}
      >
        {showAdditional ? "➖ " + t("hideAdditional") : "➕ " + t("additional")}
      </button>

      <SubmitButtons onSave={handleSubmit} onNext={onNext} />
    </form>
  );
};

export default PersonalInfoForm;

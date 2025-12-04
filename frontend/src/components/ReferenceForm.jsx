import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/axios";
import InputField from "../components/common/InputField";
import SubmitButtons from "../components/common/SubmitButtons";
import styles from "../styles/reference.module.css";

const ReferenceForm = () => {
  const { t } = useTranslation();

  const [references, setReferences] = useState([]);
  const [formData, setFormData] = useState(initialForm());
  const [editingId, setEditingId] = useState(null);
  const [referenceOnRequest, setReferenceOnRequest] = useState(false);

  function initialForm() {
    return {
      id: null,
      company: "",
      person: "",
      phone: "",
      email: ""
    };
  }

  const convertToFrontendFormat = (data) => ({
    id: data.id,
    company: data.company || "",
    person: data.person || "",
    phone: data.phone || "",
    email: data.email || ""
  });

  useEffect(() => {
    const fetchReferences = async () => {
      try {
        const res = await api.get("/reference/");
        const frontendData = (res.data.references || []).map(convertToFrontendFormat);
        setReferences(frontendData);
        setReferenceOnRequest(!!res.data.reference_on_request);
      } catch (err) {
        console.error("Referanslar alınamadı:", err);
      }
    };
    fetchReferences();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddOrUpdate = async () => {
    if (!formData.company || !formData.person) {
      alert(t("form.fillAll"));
      return;
    }

    try {
      if (editingId !== null) {
        const res = await api.put(`/reference/${editingId}`, formData);
        setReferences((prev) =>
          prev.map((ref) => (ref.id === editingId ? convertToFrontendFormat(res.data) : ref))
        );
        setEditingId(null);
      } else {
        const res = await api.post("/reference/", formData);
        const newRef = convertToFrontendFormat(res.data);
        setReferences((prev) => [newRef, ...prev]);
      }
      setFormData(initialForm());
    } catch (err) {
      console.error("Referans kaydedilemedi:", err);
    }
  };

  const handleEdit = (ref) => {
    setFormData(convertToFrontendFormat(ref));
    setEditingId(ref.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/reference/${id}`);
      setReferences((prev) => prev.filter((ref) => ref.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setFormData(initialForm());
      }
    } catch (err) {
      console.error("Referans silinemedi:", err);
    }
  };

  const toggleReferenceOnRequest = async () => {
  const newValue = !referenceOnRequest;

  // En az bir referans kaydı olması şart
  if (references.length === 0) {
    alert("Önce en az bir referans ekleyin.");
    return;
  }

  
  const latestReference = references[0];

  try {
    await api.put("/reference/toggle-request", {
      company_name: latestReference.company,
      contact_person: latestReference.person,
      phone_number: latestReference.phone,
      email_address: latestReference.email,
      on_request: newValue
    });
    setReferenceOnRequest(newValue);
  } catch (err) {
    console.error("Referans isteği durumu güncellenemedi:", err);
  }
};


  return (
    <div className={styles.referenceContainer}>
      <h2>💬 {t("reference")}</h2>

      <div className={styles.toggleRow}>
        <label className={styles.toggleLabel}>
          <span className={styles.toggleSwitch}>
            <input
              type="checkbox"
              checked={referenceOnRequest}
              onChange={toggleReferenceOnRequest}
            />
            <span className={styles.slider}></span>
          </span>
          {t("referenceOnRequest")}
        </label>
      </div>

      {references.map((ref) => (
        <div key={ref.id} className={styles.referencePreview}>
          <div className={styles.referenceHeader}>
            <strong>{ref.company}</strong> – {ref.person}
          </div>
          <div className={styles.referenceSub}>
            {ref.phone} | {ref.email}
          </div>
          <div className={styles.referenceActions}>
            <button onClick={() => handleEdit(ref)}>✏️</button>
            <button onClick={() => handleDelete(ref.id)}>❌</button>
          </div>
        </div>
      ))}

      <div className={styles.referenceForm}>
        <InputField label={t("form.company")} name="company" value={formData.company} onChange={handleChange} />
        <InputField label={t("form.contactPerson")} name="person" value={formData.person} onChange={handleChange} />
        <InputField label={t("form.phone")} name="phone" value={formData.phone} onChange={handleChange} />
        <InputField label={t("form.email")} name="email" value={formData.email} onChange={handleChange} />

        <SubmitButtons
          onSave={handleAddOrUpdate}
          showDelete={editingId !== null}
          onDelete={() => handleDelete(formData.id)}
        />
      </div>
    </div>
  );
};

export default ReferenceForm;

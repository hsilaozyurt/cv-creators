import React from "react";
import "./princeton.css";

const Princeton = ({ data }) => {
  const {
    personalInfo,
    education,
    experiences,
  } = data || {};

  return (
    <div className="princeton-container">
      <h1 className="princeton-title">Özgeçmiş</h1>

      <section className="princeton-section">
        <h2 className="princeton-section-title">KİŞİSEL</h2>
        <ul>
          <li><strong>İsim:</strong> {personalInfo?.fullName}</li>
          <li><strong>Adres:</strong> {personalInfo?.address}</li>
          <li><strong>Telefon numarası:</strong> {personalInfo?.phone}</li>
          <li><strong>E-posta:</strong> {personalInfo?.email}</li>
          <li><strong>Doğum tarihi:</strong> {personalInfo?.birthDate}</li>
          <li><strong>Doğum yeri:</strong> {personalInfo?.birthPlace}</li>
          <li><strong>Cinsiyet:</strong> {personalInfo?.gender}</li>
          <li><strong>Askerlik Durumu:</strong> {personalInfo?.militaryStatus}</li>
          <li><strong>Sürücü ehliyeti:</strong> {personalInfo?.driverLicense}</li>
        </ul>
      </section>

      <section className="princeton-section">
        <h2 className="princeton-section-title">İŞ DENEYİMİ</h2>
        {experiences?.map((exp, index) => (
          <div key={index} className="princeton-entry">
            <p><strong>{exp.startDate} - {exp.endDate}</strong></p>
            <p><strong>{exp.jobTitle}</strong></p>
            <p><em>{exp.company}, {exp.location}</em></p>
            <p>{exp.description}</p>
          </div>
        ))}
      </section>

      <section className="princeton-section">
        <h2 className="princeton-section-title">EĞİTİM VE NİTELİKLER</h2>
        {education?.map((edu, index) => (
          <div key={index} className="princeton-entry">
            <p><strong>{edu.startDate} - {edu.endDate}</strong></p>
            <p><strong>{edu.degree}</strong></p>
            <p><em>{edu.school}, {edu.city}</em></p>
            <p>{edu.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
};
export default Princeton; 
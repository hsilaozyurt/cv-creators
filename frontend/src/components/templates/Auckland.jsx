import React from "react";
import "./auckland.css";

const Auckland = ({ data }) => {
  const {
    name,
    personalInfo,
    experiences,
    education,
    skills,
    interests,
    references,
  } = data;

  return (
    <div className="cv-container">
      <h1 className="cv-header">{name?.toUpperCase()}</h1>
      <div className="cv-body">
        {/* SOL PANEL */}
        <div className="cv-left">
          <section className="cv-section">
            <h2>KİŞİSEL</h2>
            <ul>
              <li><strong>İsim:</strong> {personalInfo.fullName}</li>
              <li><strong>Adres:</strong> {personalInfo.address}</li>
              <li><strong>Telefon:</strong> {personalInfo.phone}</li>
              <li><strong>E-posta:</strong> {personalInfo.email}</li>
              <li><strong>Doğum Tarihi:</strong> {personalInfo.birthDate}</li>
              <li><strong>Doğum Yeri:</strong> {personalInfo.birthPlace}</li>
              <li><strong>Cinsiyet:</strong> {personalInfo.gender}</li>
              <li><strong>Askerlik:</strong> {personalInfo.militaryStatus}</li>
              <li><strong>Sürücü Belgesi:</strong> {personalInfo.drivingLicense}</li>
            </ul>
          </section>

          <section className="cv-section">
            <h2>İLGİ ALANLARI</h2>
            <ul>
              {interests?.map((item, idx) => (
                <li key={idx}>{item.hobby}</li>
              ))}
            </ul>
          </section>
        </div>

        
        <div className="cv-right">
          <section className="cv-section">
            <h2>İŞ DENEYİMİ</h2>
            {experiences?.map((exp, idx) => (
              <div key={idx}>
                <p className="cv-title">{exp.jobTitle} – {exp.company}</p>
                <p className="cv-sub">{exp.startDate} – {exp.endDate}</p>
                <p>{exp.description}</p>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2>EĞİTİM VE NİTELİKLER</h2>
            {education?.map((edu, idx) => (
              <div key={idx}>
                <p className="cv-title">{edu.degree}</p>
                <p className="cv-sub">{edu.institution} – {edu.year}</p>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2>REFERANSLAR</h2>
            {references?.length > 0 ? (
              references.map((ref, idx) => (
                <p key={idx}>{ref.name} - {ref.phone}</p>
              ))
            ) : (
              <p>Talep durumunda referans sunulabilir.</p>
            )}
          </section>

          <section className="cv-section">
            <h2>BECERİLER</h2>
            <ul>
              {skills?.map((skill, idx) => (
                <li key={idx}>
                  {skill.name}
                  <span className="skill-dots">
                    {"●".repeat(skill.level)}{"○".repeat(5 - skill.level)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Auckland;

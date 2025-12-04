import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import './SectionTabs.css';

const steps = [
  { label: "Profile", section: "profile" },
  { label: "Experience", section: "experience" },
  { label: "Education", section: "education" },
  { label: "References", section: "references" },
  { label: "Skills", section: "skills" },
  { label: "Contact", section: "contact-info" },
  { label: "Interests", section: "interests" },
  { label: "Template", section: "template-select" },
];

const SectionTabs = ({ activeSection }) => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'tr' ? 'en' : 'tr');
  };

  const handleClick = (section) => {
    if (section === "template-select") {
      navigate("/template-select");
    } else {
      navigate(`/dashboard?section=${section}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="section-tabs-container">
      {/* Sol taraf: sekmeler */}
      <div className="section-tabs-left">
        <div className="section-tabs">
          {steps.map((step) => (
            <button
              key={step.section}
              onClick={() => handleClick(step.section)}
              className={activeSection === step.section ? "active" : ""}
            >
              {step.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sağ taraf: Dil & Logout */}
      <div className="section-tabs-right">
        <button className="lang-button" onClick={toggleLanguage}>
          🌐 {i18n.language === 'tr' ? 'EN' : 'TR'}
        </button>
        <button className="logout-button" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default SectionTabs;

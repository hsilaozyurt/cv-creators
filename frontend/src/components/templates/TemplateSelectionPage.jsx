import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionTabs from "../SectionTabs";
import "./TemplateSelectionPage.css";

const templates = [
  {
    name: "Auckland",
    img: "/images/auckland-preview.png",
  },
  {
    name: "Princeton",
    img: "/images/princeton-preview.jpg",
  },
];

const TemplateSelectionPage = ({ onSelect }) => {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleSelect = (templateName) => {
    setSelected(templateName);
    if (onSelect) {
      onSelect(templateName);
    }

    
    navigate(`/preview/${templateName.toLowerCase()}`);
  };

  return (
    <div className="dashboard">
      <SectionTabs activeSection="template-select" />

      <div className="card">
        <h2 className="title">CV Şablonunu Seç</h2>
        <p className="subtitle">
          Lütfen CV’nizi hangi şablonla görüntülemek istediğinizi seçin.
        </p>

        <div className="template-grid">
          {templates.map((template) => (
            <div
              key={template.name}
              className={`template-card ${selected === template.name ? "selected" : ""}`}
              onClick={() => handleSelect(template.name)}
            >
              <img src={template.img} alt={template.name} />
              <h3>{template.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateSelectionPage;

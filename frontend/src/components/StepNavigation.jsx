import React from "react";
import { useNavigate } from "react-router-dom";
import "./StepNavigation.css"; // renkler, aktif stil vs burada

const steps = [
  { label: "Profile", path: "/personal-info" },
  { label: "Experience", path: "/experience" },
  { label: "Education", path: "/education" },
  { label: "References", path: "/references" },
  { label: "Skills", path: "/skills" },
  { label: "Contact", path: "/contact-info" },
  { label: "Interests", path: "/interests" },
  { label: "Template", path: "/template-select" },
];

const StepNavigation = () => {
  const navigate = useNavigate();
  const currentPath = window.location.pathname;

  return (
    <div className="step-nav">
      {steps.map((step) => (
        <button
          key={step.path}
          onClick={() => navigate(step.path)}
          className={`step-button ${currentPath === step.path ? "active" : ""}`}
        >
          {step.label}
        </button>
      ))}
    </div>
  );
};

export default StepNavigation;

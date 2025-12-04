import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PersonalInfoForm from "../components/PersonalInfoForm";
import ExperienceForm from "../components/ExperienceForm";
import EducationForm from "../components/EducationForm";
import ReferenceForm from "../components/ReferenceForm";
import ContactInfoForm from "../components/ContactInfoForm";
import SkillForm from "../components/SkillForm";
import InterestForm from "../components/InterestForm";
import SectionTabs from '../components/SectionTabs';

import './dashboard.css';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const activeSection = params.get("section") || "profile";

  const handleSectionChange = (section) => {
    navigate(`/dashboard?section=${section}`);
  };

  return (
    <div className="dashboard">
      <SectionTabs
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      <div className="section-content"> 
        {activeSection === "profile" && <PersonalInfoForm />}
        {activeSection === "experience" && <ExperienceForm />}
        {activeSection === "education" && <EducationForm />}
        {activeSection === "references" && <ReferenceForm />}
        {activeSection === "skills" && <SkillForm />}
        {activeSection === "contact-info" && <ContactInfoForm />}
        {activeSection === "interests" && <InterestForm />}
      </div>
    </div>
  );
};

export default Dashboard;

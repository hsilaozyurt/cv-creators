import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";

import PersonalInfoForm from "./components/PersonalInfoForm";  
import ExperienceForm from "./components/ExperienceForm";
import EducationForm from "./components/EducationForm";
import ReferenceForm from "./components/ReferenceForm";
import SkillForm from "./components/SkillForm";
import ContactInfoForm from "./components/ContactInfoForm";
import InterestForm from "./components/InterestForm";
import TemplateSelectionPage from "./components/templates/TemplateSelectionPage";

// ✅ Yeni eklenen bileşenler:
import Preview from "./pages/Preview"; 


const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  const [template, setTemplate] = useState("Auckland");

  return (
    <Router>
      <Routes>

        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />

        <Route
          path="/personal-info"
          element={
            <ProtectedRoute>
              <PersonalInfoForm onNext={() => window.location.href = "/experience"} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/experience"
          element={
            <ProtectedRoute>
              <ExperienceForm onNext={() => window.location.href = "/education"} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/education"
          element={
            <ProtectedRoute>
              <EducationForm onNext={() => window.location.href = "/references"} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/references"
          element={
            <ProtectedRoute>
              <ReferenceForm onNext={() => window.location.href = "/skills"} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/skills"
          element={
            <ProtectedRoute>
              <SkillForm onNext={() => window.location.href = "/contact-info"} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact-info"
          element={
            <ProtectedRoute>
              <ContactInfoForm onNext={() => window.location.href = "/interests"} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/interests"
          element={
            <ProtectedRoute>
              <InterestForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/template-select"
          element={
            <ProtectedRoute>
              <TemplateSelectionPage onSelect={setTemplate} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard selectedTemplate={template} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/preview/:templateName"
          element={
            <ProtectedRoute>
              <Preview />
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

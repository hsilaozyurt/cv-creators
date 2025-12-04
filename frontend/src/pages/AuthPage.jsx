import React from "react";
import Login from "./Login";
import Signup from "./Signup";
import "../styles/auth-page.css";
import Navbar from "../components/Navbar";

const AuthPage = () => {
  return (
     <div>
      <Navbar />  
      <div className="promo-banner">
        <h1>Profesyonel CV’nizi buradan oluşturun</h1>
        <p>Profesyonel CV’nizi 15 dakikada hazırlayıp indirin.</p>
      </div>
      <div className="auth-info-banner">
  <div className="auth-info-icon">⭐️⭐️⭐️</div>
  <div>
    <h3>Quick and easy resume builder</h3>
    <p>
      With our online CV maker, it is simple for anyone to quickly create a professional resume.
      Enter your personal details and begin filling out your resume content. Finally, choose one 
      of our 36 available resume layouts, and download your resume.
    </p>
  </div>
</div>

    <div className="auth-wrapper">
      <div className="auth-card">
        <Login />
      </div>
      <div className="auth-card">
        <Signup />
      </div>
    </div>
    </div>
  );
};

export default AuthPage;

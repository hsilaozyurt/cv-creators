import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="dashboard-layout">
      <div className="section-tabs">
        <NavLink to="/dashboard/personal" activeclassname="active">Profile</NavLink>
        <NavLink to="/dashboard/experience" activeclassname="active">Experience</NavLink>
        <NavLink to="/dashboard/education" activeclassname="active">Education</NavLink>
        <NavLink to="/dashboard/reference" activeclassname="active">References</NavLink>
        <NavLink to="/dashboard/skill" activeclassname="active">Skills</NavLink>
        <NavLink to="/dashboard/contact" activeclassname="active">Contact</NavLink>
        <NavLink to="/dashboard/interest" activeclassname="active">Interests</NavLink>
      </div>

      <div className="dashboard-content">
        <Outlet /> 
      </div>
    </div>
  );
};

export default DashboardLayout;

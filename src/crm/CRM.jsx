import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Services from "./pages/Services";
import Employees from "./pages/Employees";
import Shifts from "./pages/Shifts";
import Finance from "./pages/Finance";
import Settings from "./pages/Settings";
import Scheduling from "./pages/Scheduling";
import { useNavigate } from "react-router-dom";
import { logo } from "../assets";

const sections = [
  "Dashboard",
  "Clients",
  "Scheduling",
  "Services",
  "Employees",
  "Shifts",
  "Finance",
  "Settings",
];

const CRM = () => {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  const renderSection = () => {
    switch (activeSection) {
      case "Dashboard":
        return <Dashboard />;
      case "Clients":
        return <Clients />;
      case "Scheduling":
        return <Scheduling />;
      case "Services":
        return <Services />;
      case "Employees":
        return <Employees />;
      case "Shifts":
        return <Shifts />;
      case "Finance":
        return <Finance />;
      case "Settings":
        return <Settings />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-primary min-h-screen flex">
      <div className="fixed top-0 left-0 h-screen">
        <Sidebar
          sections={sections}
          active={activeSection}
          setActive={setActiveSection}
          handleLogout={handleLogout}
        />
      </div>

       <main className="flex-1 ml-[250px] p-6">
        <div className="flex justify-end mb-8">
          <img src={logo} alt="logo" className="w-[100px] h-[100px]" />
        </div>

        {renderSection()}
      </main>
    </div>
  );
};

export default CRM;

import React from "react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Scissors,
  Briefcase,
  Clock,
  Wallet,
  Settings,
  LogOut,
} from "lucide-react";

const icons = {
  Dashboard: <LayoutDashboard size={18} />,
  Clients: <Users size={18} />,
  Scheduling: <Calendar size={18} />,
  Services: <Scissors size={18} />,
  Employees: <Briefcase size={18} />,
  Shifts: <Clock size={18} />,
  Finance: <Wallet size={18} />,
  Settings: <Settings size={18} />,
};

const Sidebar = ({ sections, active, setActive, handleLogout }) => {
  return (
    <nav className="w-56 bg-gray-800 text-white flex flex-col justify-between h-screen sticky top-0 rounded-lg shadow-lg">
      <ul className="p-4">
        {sections.map((s) => (
          <li
            key={s}
            onClick={() => setActive(s)}
            className={`cursor-pointer py-2 px-3 rounded-md mb-1 flex items-center space-x-2 transition-colors ${
              active === s ? "bg-blue-600" : "hover:bg-gray-700"
            }`}
          >
            {icons[s]}
            <span>{s}</span>
          </li>
        ))}
      </ul>


      <div className="p-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-700 transition"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;

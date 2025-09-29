import React, { useState } from "react";
import { dummyServices } from "../data/dummyServices";

const Services = () => {
  const [openServiceId, setOpenServiceId] = useState(null);

  const toggleDropdown = (id) => {
    setOpenServiceId(openServiceId === id ? null : id);
  };

  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Services</h2>
        <div>
          <button className="bg-green-600 px-4 py-2 rounded-2xl mr-2 hover:bg-green-500 transition">
            Add Service
          </button>
          <button className="bg-blue-600 px-4 py-2 rounded-2xl hover:bg-blue-500 transition">
            Edit Services
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {dummyServices.map((s) => (
          <div
            key={s.id}
            className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleDropdown(s.id)}
            >
              <h3 className="text-lg mb-2 font-bold text-gray-400">{s.name}</h3>
              <span className="text-gray-400">
                {openServiceId === s.id ? "▲" : "▼"}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Duration: {s.duration} min</span>
              <span>Price: {s.price.toLocaleString()} RSD</span>
            </div>

            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                openServiceId === s.id ? "max-h-96 mt-4" : "max-h-0"
              }`}
            >
              <div className="text-sm border-t border-gray-700 pt-2">
                <div className="mb-2 font-semibold text-gray-300">Providers:</div>
                <ul className="list-disc list-inside mb-2">
                  {s.employees.map((emp, idx) => (
                    <li key={idx}>{emp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;




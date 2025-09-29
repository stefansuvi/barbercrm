import React from "react";
import { dummyEmployees } from "../data/dummyEmployees";

const Employees = () => {
  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold">Employees</h2>
          <p className="text-gray-400">Manage your staff</p>
        </div>
        <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700">
          + Add Employee
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dummyEmployees.map((e) => (
          <div
            key={e.id}
            className="bg-gray-900 rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <div className="h-16 bg-gradient-to-r from-purple-700 to-blue-700"></div>

            <div className="p-4 -mt-8">
         
              <div className="w-16 h-16 mx-auto rounded-full bg-gray-800 flex items-center justify-center text-gray-400 border-4 border-gray-900">
                👤
              </div>

              <div className="text-center mt-3">
                <h3 className="text-lg font-semibold">{e.name}</h3>
                <p className="text-gray-400 text-sm">{e.role}</p>
              </div>

              <div className="mt-3 text-gray-300 text-sm space-y-1 text-center">
                <p>
                  Clients: <span className="font-semibold">{e.clients}</span>
                </p>
              </div>

              <div className="mt-3">
                <p className="text-gray-400 text-xs mb-1">Services:</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {e.services.map((s, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-800 text-gray-300 rounded-full text-xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 mt-5 justify-center">
                <button className="bg-blue-600 px-3 py-1.5 text-sm rounded-lg hover:bg-blue-700">
                  Profile
                </button>
                <button className="bg-gray-700 px-3 py-1.5 text-sm rounded-lg hover:bg-gray-600">
                  Schedule
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Employees;

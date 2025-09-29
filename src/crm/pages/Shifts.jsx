import React, { useState } from "react";
import { addDays, startOfWeek, format } from "date-fns";

const employees = ["Mila", "Sara", "Ana", "Jelena"];

const shifts = {
  Monday: {
    Mila: "09:00 - 15:00",
    Sara: "15:00 - 21:00",
    Ana: "09:00 - 15:00",
    Jelena: "15:00 - 21:00",
  },
  Tuesday: {
    Mila: "15:00 - 21:00",
    Sara: "09:00 - 15:00",
    Ana: "15:00 - 21:00",
    Jelena: "09:00 - 15:00",
  },
  Wednesday: {
    Mila: "09:00 - 15:00",
    Sara: "15:00 - 21:00",
    Ana: "09:00 - 15:00",
    Jelena: "15:00 - 21:00",
  },
  Thursday: {
    Mila: "15:00 - 21:00",
    Sara: "09:00 - 15:00",
    Ana: "15:00 - 21:00",
    Jelena: "09:00 - 15:00",
  },
  Friday: {
    Mila: "09:00 - 15:00",
    Sara: "15:00 - 21:00",
    Ana: "09:00 - 15:00",
    Jelena: "15:00 - 21:00",
  },
  Saturday: {
    Mila: "15:00 - 21:00",
    Sara: "09:00 - 15:00",
    Ana: "15:00 - 21:00",
    Jelena: "09:00 - 15:00",
  },
  Sunday: {
    Mila: "-",
    Sara: "-",
    Ana: "-",
    Jelena: "-",
  },
};

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const ShiftsTable = () => {
  const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));

  const goToNextWeek = () => setCurrentWeek(addDays(currentWeek, 7));
  const goToPreviousWeek = () => setCurrentWeek(addDays(currentWeek, -7));
  const goToToday = () => setCurrentWeek(startOfWeek(new Date(), { weekStartsOn: 1 }));

  return (
    <div className="p-6 bg-gray-900 rounded-xl shadow-lg text-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Employee Shifts </h2>
        <div className="flex gap-2">
          <button onClick={goToPreviousWeek} className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600">← Previous</button>
          <button onClick={goToToday} className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-500">Today</button>
          <button onClick={goToNextWeek} className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600">Next →</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-700 text-sm">
          <thead>
            <tr>
              <th className="border border-gray-700 px-4 py-2 bg-gray-800">Day</th>
              {employees.map((emp) => (
                <th key={emp} className="border border-gray-700 px-4 py-2 bg-gray-800">
                  {emp}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {daysOfWeek.map((day, index) => {
              const date = addDays(currentWeek, index);
              return (
                <tr key={day}>
                  <td className="border border-gray-700 px-4 py-2 font-semibold bg-gray-800 whitespace-nowrap">
                    {day}, {format(date, "dd.MM.yyyy")}
                  </td>
                  {employees.map((emp) => (
                    <td key={emp} className="border border-gray-700 px-4 py-2 text-center">
                      {shifts[day][emp]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ShiftsTable;

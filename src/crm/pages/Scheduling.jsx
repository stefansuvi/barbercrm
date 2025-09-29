import React, { useState } from "react";
import { Dialog } from "@headlessui/react";

const employees = ["Mila", "Sara", "Ana", "Jelena"];

const events = [
  { id: 0, title: "Ana P.", date: new Date(2025, 7, 1), employee: "Mila" },
  { id: 1, title: "Marko M.", date: new Date(2025, 7, 1), employee: "Mila" },
  { id: 2, title: "Jelena P.", date: new Date(2025, 7, 1), employee: "Sara" },
  { id: 3, title: "Milan J.", date: new Date(2025, 7, 2), employee: "Ana" },
  { id: 4, title: "Ivana M.", date: new Date(2025, 7, 2), employee: "Jelena" },
  { id: 5, title: "Petar P.", date: new Date(2025, 7, 3), employee: "Mila" },
  { id: 6, title: "Nina N.", date: new Date(2025, 7, 3), employee: "Sara" },
];

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Scheduling = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 7, 1));
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Promena meseca
  const changeMonth = (offset) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + offset);
    setCurrentMonth(newMonth);
  };

  const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
  const daysInMonth = Array.from(
    { length: endOfMonth.getDate() },
    (_, i) => new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i + 1)
  );

  const getAppointments = (day) =>
    events.filter((e) => e.date.toDateString() === day.toDateString());

  const openDay = (day) => {
    setSelectedDate(day);
    setSelectedEmployee(null);
  };

  const filteredAppointments = selectedDate
    ? events.filter(
        (e) =>
          e.date.toDateString() === selectedDate.toDateString() &&
          (!selectedEmployee || e.employee === selectedEmployee)
      )
    : [];
    
  const blankDays = Array.from({ length: startOfMonth.getDay() });

  return (
    <div className="text-white p-6 bg-gray-900 rounded-xl shadow-lg min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => changeMonth(-1)}
          className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600"
        >
          &lt;
        </button>
        <h2 className="text-3xl font-bold">
          {currentMonth.toLocaleString("default", { month: "long", year: "numeric" })}
        </h2>
        <button
          onClick={() => changeMonth(1)}
          className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600"
        >
          &gt;
        </button>
      </div>

      <div className="grid grid-cols-7 text-center mb-2">
        {daysOfWeek.map((d) => (
          <div key={d} className="font-semibold text-gray-400">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 bg-gray-800 p-4 rounded-xl">
        {blankDays.map((_, i) => (
          <div key={"blank-" + i} />
        ))}
        {daysInMonth.map((day) => {
          const appts = getAppointments(day);
          return (
            <div
              key={day.toDateString()}
              className="h-28 bg-gray-900 rounded-lg p-2 flex flex-col justify-between cursor-pointer hover:bg-gray-700 transition"
              onClick={() => openDay(day)}
            >
              <span className="text-sm text-gray-400">{day.getDate()}</span>
              {appts.length > 0 && (
                <div className="bg-blue-600 text-xs px-2 py-1 rounded-lg">
                  {appts.length} appointments
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Dialog
        open={!!selectedDate}
        onClose={() => setSelectedDate(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-gray-900 rounded-xl shadow-lg p-6 w-[500px] text-white">
            <Dialog.Title className="text-xl font-bold mb-4">
              Appointments for {selectedDate?.toDateString()}
            </Dialog.Title>

            <div className="flex gap-2 mb-4 flex-wrap">
              {employees.map((emp) => (
                <button
                  key={emp}
                  onClick={() =>
                    setSelectedEmployee(selectedEmployee === emp ? null : emp)
                  }
                  className={`px-3 py-1 rounded-lg text-sm ${
                    selectedEmployee === emp
                      ? "bg-blue-600"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  {emp}
                </button>
              ))}
            </div>

           
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((e) => (
                  <li
                    key={e.id}
                    className="bg-gray-800 p-3 rounded-lg flex justify-between text-white"
                  >
                    <span>{e.title}</span>
                    <span className="text-gray-400 text-sm">{e.employee}</span>
                  </li>
                ))
              ) : (
                <p className="text-white">No appointments</p>
              )}
            </ul>

            <div className="mt-6 flex justify-end">
              <button
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg"
                onClick={() => setSelectedDate(null)}
              >
                Close
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default Scheduling;

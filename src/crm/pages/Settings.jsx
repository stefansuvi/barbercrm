import React from "react";

const Settings = () => {
  return (
    <div className="text-white p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-400">Configure your barbershop settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-900 rounded-xl p-6 shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>🏢</span> Business Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Business Name</label>
                <input
                  type="text"
                  defaultValue="TidyMe Barbershop"
                  className="w-full bg-gray-800 rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  defaultValue="contact@tidyme.com"
                  className="w-full bg-gray-800 rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                <input
                  type="text"
                  defaultValue="+1 (555) 123-4567"
                  className="w-full bg-gray-800 rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Address</label>
                <input
                  type="text"
                  defaultValue="123 Main Street, Belgrade, Serbia"
                  className="w-full bg-gray-800 rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-6 shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>⏰</span> Business Hours
            </h2>
            <div className="space-y-4">
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="w-24">{day}</span>
                  <select className="bg-gray-800 rounded-lg px-2 py-1">
                    <option>00:00</option>
                  </select>
                  <span>to</span>
                  <select className="bg-gray-800 rounded-lg px-2 py-1">
                    <option>00:00</option>
                  </select>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="toggle" /> Closed
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-900 rounded-xl p-6 shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>🔔</span> Notifications
            </h2>
            <div className="space-y-3 text-sm">
              {[
                "Email notifications",
                "SMS reminders",
                "Appointment confirmations",
                "Marketing updates",
              ].map((label, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span>{label}</span>
                  <input type="checkbox" className="toggle" defaultChecked={i < 3} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-6 shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>👤</span> Account
            </h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  defaultValue="admin@tidyme.com"
                  className="w-full bg-gray-800 rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Password</label>
                <input
                  type="password"
                  defaultValue="********"
                  className="w-full bg-gray-800 rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
              <button className="w-full bg-blue-600 py-2 rounded-lg hover:bg-blue-700">
                Change Password
              </button>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-6 shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>🛡️</span> Privacy
            </h2>
            <div className="space-y-3 text-sm">
              {[
                "Data collection consent",
                "Marketing emails",
                "Share analytics data",
              ].map((label, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span>{label}</span>
                  <input type="checkbox" className="toggle" defaultChecked={i === 0} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
          💾 Save Changes
        </button>
      </div>
    </div>
  );
};

export default Settings;

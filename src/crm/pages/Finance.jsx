import React, { useState } from "react";
import FinanceChart from "../components/charts/FinanceChart";

const Finance = () => {
  const [view, setView] = useState("monthly");

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-2">Finance</h1>
      <p className="mb-6 text-gray-400">Track your revenue and expenses</p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-gray-400">Today's Revenue</p>
          <p className="text-green-500 text-2xl font-bold">25,000 RSD</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-gray-400">This Week</p>
          <p className="text-blue-500 text-2xl font-bold">120,000 RSD</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-gray-400">This Month</p>
          <p className="text-purple-500 text-2xl font-bold">450,000 RSD</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-gray-400">Expenses</p>
          <p className="text-red-500 text-2xl font-bold">85,000 RSD</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-4 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>

          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setView("today")}
              className={`px-4 py-2 rounded-xl ${
                view === "today" ? "bg-blue-500" : "bg-gray-700"
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setView("weekly")}
              className={`px-4 py-2 rounded-xl ${
                view === "weekly" ? "bg-blue-500" : "bg-gray-700"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setView("monthly")}
              className={`px-4 py-2 rounded-xl ${
                view === "monthly" ? "bg-blue-500" : "bg-gray-700"
              }`}
            >
              Monthly
            </button>
          </div>

          {view === "today" && (
            <p>Today's revenue: <strong>15,000 RSD</strong></p>
          )}
          {view === "weekly" && (
            <p>Weekly revenue: <strong>45,000 RSD</strong></p>
          )}
          {view === "monthly" && (
            <>
              <p>Total revenue: <strong>1,200,000 RSD</strong></p>
              <p>Monthly revenue: <strong>120,000 RSD</strong></p>
            </>
          )}

          <div className="mt-6">
            <FinanceChart view={view} />
          </div>
        </div>

        <div className="bg-gray-800 p-4 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4">Service Revenue</h3>
          <div className="space-y-4">
            <div>
              <p className="flex justify-between">
                <span>Haircut</span> <span>200,000 RSD</span>
              </p>
              <div className="w-full bg-gray-700 h-2 rounded">
                <div className="bg-blue-500 h-2 rounded" style={{ width: "40%" }}></div>
              </div>
              <p className="text-sm text-gray-400">40%</p>
            </div>
            <div>
              <p className="flex justify-between">
                <span>Beard Trim</span> <span>75,000 RSD</span>
              </p>
              <div className="w-full bg-gray-700 h-2 rounded">
                <div className="bg-blue-400 h-2 rounded" style={{ width: "15%" }}></div>
              </div>
              <p className="text-sm text-gray-400">15%</p>
            </div>
            <div>
              <p className="flex justify-between">
                <span>Hair & Beard</span> <span>125,000 RSD</span>
              </p>
              <div className="w-full bg-gray-700 h-2 rounded">
                <div className="bg-blue-500 h-2 rounded" style={{ width: "25%" }}></div>
              </div>
              <p className="text-sm text-gray-400">25%</p>
            </div>
            <div>
              <p className="flex justify-between">
                <span>Hair Coloring</span> <span>50,000 RSD</span>
              </p>
              <div className="w-full bg-gray-700 h-2 rounded">
                <div className="bg-blue-300 h-2 rounded" style={{ width: "10%" }}></div>
              </div>
              <p className="text-sm text-gray-400">10%</p>
            </div>
            <div>
              <p className="flex justify-between">
                <span>Other Services</span> <span>50,000 RSD</span>
              </p>
              <div className="w-full bg-gray-700 h-2 rounded">
                <div className="bg-blue-200 h-2 rounded" style={{ width: "10%" }}></div>
              </div>
              <p className="text-sm text-gray-400">10%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Finance;

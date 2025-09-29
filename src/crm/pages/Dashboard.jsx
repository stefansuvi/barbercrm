import React, { useEffect, useState } from "react";

const appointmentsToday = 20;
const newClientsToday = 8;
const revenueToday = 120000;
const visitsToday = 49;
const popularService = "Haircut";

// easing funkcija (quadratic ease-out)
const easeOutQuad = (t) => t * (2 - t);

const Counter = ({ target, duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1); 
      const easedProgress = easeOutQuad(progress);

      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return <>{count.toLocaleString()}</>;
};

const Dashboard = () => {
  const today = new Date();
  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };
  const formattedDate = today.toLocaleDateString("en-US", options);

  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      <p className="text-lg mb-8 text-gray-300">
        <span className="font-semibold text-white">{formattedDate}</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg mb-2 text-gray-400">Appointments Today</h3>
          <p className="text-3xl font-bold text-blue-400">
            <Counter target={appointmentsToday} />
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg mb-2 text-gray-400">New Clients</h3>
          <p className="text-3xl font-bold text-green-400">
            <Counter target={newClientsToday} />
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg mb-2 text-gray-400">Revenue</h3>
          <p className="text-3xl font-bold text-yellow-400">
            <Counter target={revenueToday} />
            &nbsp;RSD
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg mb-2 text-gray-400">Visits Today</h3>
          <p className="text-3xl font-bold text-yellow-400">
            <Counter target={visitsToday} />
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg mb-2 text-gray-400">Popular Service</h3>
          <p className="text-3xl font-bold text-pink-400">{popularService}</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg mb-2 text-gray-400">Dummy</h3>
          <p className="text-3xl font-bold text-yellow-400">
            <Counter target={visitsToday} />
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


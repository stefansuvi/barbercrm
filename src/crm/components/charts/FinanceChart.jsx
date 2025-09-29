import React from 'react';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const monthlyData = [
  { month: 'Jan', revenue: 85000, clients: 220 },
  { month: 'Feb', revenue: 92000, clients: 240 },
  { month: 'Mar', revenue: 97000, clients: 260 },
  { month: 'Apr', revenue: 88000, clients: 210 },
  { month: 'May', revenue: 102000, clients: 280 },
  { month: 'Jun', revenue: 110000, clients: 300 },
  { month: 'Jul', revenue: 120000, clients: 320 },
  { month: 'Aug', revenue: 95000, clients: 230 }
];

const weeklyData = [
  { week: 'Monday', revenue: 11000, clients: 25 },
  { week: 'Tuesday', revenue: 13000, clients: 30 },
  { week: 'Wednesday', revenue: 9500, clients: 20 },
  { week: 'Thursday', revenue: 11500, clients: 27 },
  { week: 'Friday', revenue: 11500, clients: 29 },
  { week: 'Saturday', revenue: 11500, clients: 22 }
];

const todayData = [
  { hour: '9h', revenue: 2000, clients: 3 },
  { hour: '10h', revenue: 2000, clients: 2 },
  { hour: '11h', revenue: 3500, clients: 7 },
  { hour: '12h', revenue: 2000, clients: 3 },
  { hour: '13h', revenue: 4000, clients: 6 },
  { hour: '14h', revenue: 2000, clients: 2 },
  { hour: '15h', revenue: 2500, clients: 4 },
  { hour: '16h', revenue: 2000, clients: 3 },
  { hour: '17h', revenue: 3000, clients: 5 }
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const { revenue, clients } = payload[0].payload;
    return (
      <div className="bg-gray-900 text-white p-3 rounded shadow-lg text-sm">
        <p className="font-semibold">{label}</p>
        {clients !== undefined && <p>Clients: <strong>{clients}</strong></p>}
        <p>Revenue: <strong>{revenue.toLocaleString()} RSD</strong></p>
      </div>
    );
  }
  return null;
};

const FinanceChart = ({ view }) => {
  let chartData = monthlyData;
  let dataKey = "month";
  let title = "Monthly Revenue";

  if (view === "weekly") {
    chartData = weeklyData;
    dataKey = "week";
    title = "Weekly Revenue";
  } else if (view === "today") {
    chartData = todayData;
    dataKey = "hour";
    title = "Today's Revenue";
  }

  return (
    <div className="bg-gray-800 p-4 rounded shadow">
      <h3 className="text-lg mb-4 text-white">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid stroke="#444" />
          <XAxis dataKey={dataKey} stroke="#fff" />
          <YAxis stroke="#fff" />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="revenue" stroke="#00d4ff" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FinanceChart;


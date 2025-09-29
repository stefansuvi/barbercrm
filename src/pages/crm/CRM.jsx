import React, { useState } from 'react'
import CRMNavbar from '../../components/CRMNavbar'
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar'
import format from 'date-fns/format'
import parse from 'date-fns/parse'
import startOfWeek from 'date-fns/startOfWeek'
import getDay from 'date-fns/getDay'
import enUS from 'date-fns/locale/en-US'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

import 'react-big-calendar/lib/css/react-big-calendar.css'

const locales = {
  'en-US': enUS,
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

const sections = [
  'Dashboard',
  'Clients',
  'Appointments',
  'Services',
  'Employees',
  'Finance',
  'Settings',
]

const dummyClients = [
  { id: 1, name: 'Jelena Petrović', phone: '0641234567', lastVisit: '2025-08-01', totalRevenue: 45000 },
  { id: 2, name: 'Marko Marković', phone: '0659876543', lastVisit: '2025-08-05', totalRevenue: 38000 },
]

const employees = [
  { id: 1, name: 'Milan' },
  { id: 2, name: 'Ivana' },
  { id: 3, name: 'Marko' },
]

const employeesWithDetails = [
  { id: 1, name: 'Milan', position: 'Hairdresser', workHours: '09:00 - 17:00' },
  { id: 2, name: 'Ivana', position: 'Beautician', workHours: '10:00 - 18:00' },
  { id: 3, name: 'Marko', position: 'Barber', workHours: '08:00 - 16:00' },
]

const services = [
  { id: 1, name: 'Haircut', employees: ['Milan', 'Ivana'], duration: '30 min', price: 1500 },
  { id: 2, name: 'Manicure', employees: ['Ivana'], duration: '45 min', price: 2000 },
  { id: 3, name: 'Beard Trim', employees: ['Marko'], duration: '20 min', price: 1000 },
  { id: 4, name: 'Facial', employees: ['Ivana', 'Marko'], duration: '60 min', price: 3000 },
  { id: 5, name: 'Hair Coloring', employees: ['Milan'], duration: '90 min', price: 5000 },
  { id: 6, name: 'Pedicure', employees: ['Ivana'], duration: '50 min', price: 2500 },
  { id: 7, name: 'Shampoo & Blow Dry', employees: ['Milan', 'Marko'], duration: '40 min', price: 1800 },
]

const appointments = [
  {
    id: 1,
    title: 'Jelena Petrović',
    start: new Date(2025, 7, 9, 9, 0),
    end: new Date(2025, 7, 9, 9, 30),
    resourceId: 1,
  },
  {
    id: 2,
    title: 'Marko Marković',
    start: new Date(2025, 7, 9, 10, 0),
    end: new Date(2025, 7, 9, 10, 45),
    resourceId: 2,
  },
  {
    id: 3,
    title: 'Ivana Ilić',
    start: new Date(2025, 7, 9, 15, 0),
    end: new Date(2025, 7, 9, 15, 30),
    resourceId: 3,
  },
]

const resources = employees.map(e => ({ resourceId: e.id, resourceTitle: e.name }))

const monthlyRevenueData = [
  { month: 'Mar 2025', revenue: 40000 },
  { month: 'Apr 2025', revenue: 50000 },
  { month: 'May 2025', revenue: 55000 },
  { month: 'Jun 2025', revenue: 60000 },
  { month: 'Jul 2025', revenue: 70000 },
]

const CRM = () => {
  const [activeSection, setActiveSection] = useState('Dashboard')

  const onSelectEvent = event => alert(`Appointment with ${event.title}`)

  function renderSection() {
    switch (activeSection) {
      case 'Dashboard':
        return (
          <div className="text-white p-5 max-w-4xl mx-auto">
            <h2 className="text-2xl mb-4">Dashboard</h2>
            <p>Number of appointments today: <strong>5</strong></p>
            <p>Number of new clients: <strong>3</strong></p>
            <p>Revenue (dummy): <strong>120,000 RSD</strong></p>
          </div>
        )
      case 'Clients':
        return (
          <div className="text-white p-5">
            <h2 className="text-2xl mb-4">Clients</h2>
            <ul>
              {dummyClients.map(c => (
                <li key={c.id} className="mb-2 border-b border-gray-600 pb-2 flex justify-between items-center">
                  <div>
                    <div><strong>{c.name}</strong></div>
                    <div>Phone: {c.phone}</div>
                    <div>Last visit: {c.lastVisit}</div>
                  </div>
                  <div className="text-green-400 font-semibold">
                    Total Revenue: {c.totalRevenue.toLocaleString()} RSD
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )
      case 'Appointments':
        return (
          <>
            <style>{`
              .rbc-header,
              .rbc-resource-header,
              .rbc-toolbar,
              .rbc-time-header-cell {
                color: white !important;
              }
            `}</style>

            <div className="p-4 bg-gray-900 rounded max-w-7xl mx-auto overflow-auto">
              <h2 className="text-white text-2xl mb-4">Appointments</h2>
              <Calendar
                localizer={localizer}
                events={appointments}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 600 }}
                views={[Views.DAY]}
                step={15}
                timeslots={2}
                defaultView={Views.DAY}
                resources={resources}
                resourceIdAccessor="resourceId"
                resourceTitleAccessor="resourceTitle"
                onSelectEvent={onSelectEvent}
                min={new Date(2025, 7, 9, 8, 0)}
                max={new Date(2025, 7, 9, 19, 0)}
                showMultiDayTimes={false}
              />
            </div>
          </>
        )
      case 'Services':
        return (
          <div className="text-white p-5 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl">Services</h2>
              <button
                className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded"
                onClick={() => alert('Edit Services clicked!')}
              >
                Edit Services
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map(s => (
                <div
                  key={s.id}
                  className="flex justify-between items-center bg-gray-800 p-4 rounded shadow hover:shadow-lg transition cursor-pointer"
                >
                  <div>
                    <div className="text-lg font-semibold">{s.name}</div>
                    <div className="text-gray-400 text-sm">
                      {s.employees.join(', ')}
                    </div>
                  </div>
                  <div className="text-right text-gray-300">
                    <div>{s.duration}</div>
                    <div className="font-semibold">{s.price.toLocaleString()} RSD</div>
                  </div>
                </div>
              ))}
            </div>
            <button
              className="mt-6 bg-green-600 hover:bg-green-700 transition text-white px-5 py-2 rounded"
              onClick={() => alert('Add a Service clicked!')}
            >
              Add a Service
            </button>
          </div>
        )
      case 'Employees':
        return (
          <div className="text-white p-5 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl">Employees</h2>
              <div className="space-x-4">
                <button
                  className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded"
                  onClick={() => alert('Edit Employees clicked!')}
                >
                  Edit Employees
                </button>
                <button
                  className="bg-green-600 hover:bg-green-700 transition text-white px-4 py-2 rounded"
                  onClick={() => alert('Add Employee clicked!')}
                >
                  Add Employee
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {employeesWithDetails.map(e => {
                const employeeServices = services
                  .filter(s => s.employees.includes(e.name))
                  .map(s => s.name)

                return (
                  <div
                    key={e.id}
                    className="bg-gray-800 rounded-lg shadow-md p-5 hover:shadow-xl transition-shadow cursor-pointer"
                    title={`${e.name} - ${e.position}`}
                  >
                    <h3 className="text-xl font-semibold mb-1">{e.name}</h3>
                    <p className="text-gray-300">{e.position}</p>
                    <p className="text-gray-400 mt-2">Work hours: {e.workHours}</p>

                    <div className="mt-4">
                      <div className="text-gray-400 font-semibold mb-1">Services:</div>
                      {employeeServices.length > 0 ? (
                        <ul className="list-disc list-inside text-gray-300">
                          {employeeServices.map((serviceName, idx) => (
                            <li key={idx}>{serviceName}</li>
                          ))}
                        </ul>
                      ) : (
                        <div className="text-gray-500 italic">No services assigned</div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      case 'Finance':
        return (
          <div className="text-white p-5 max-w-3xl mx-auto">
            <h2 className="text-2xl mb-6">Finance</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-800 p-5 rounded shadow text-center">
                <div className="text-gray-400">Total Revenue</div>
                <div className="text-3xl font-semibold mt-2">1,200,000 RSD</div>
              </div>
              <div className="bg-gray-800 p-5 rounded shadow text-center">
                <div className="text-gray-400">Monthly Revenue</div>
                <div className="text-3xl font-semibold mt-2">120,000 RSD</div>
              </div>
              <div className="bg-gray-800 p-5 rounded shadow text-center">
                <div className="text-gray-400">Today's Revenue</div>
                <div className="text-3xl font-semibold mt-2">15,000 RSD</div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyRevenueData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#8884d8" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )
      case 'Settings':
        return <div className="text-white p-5 max-w-4xl mx-auto">User and system settings will be here.</div>
      default:
        return null
    }
  }

  return (
    <div className="bg-primary min-h-screen flex flex-col">
      <CRMNavbar />
      <div className="flex flex-1">
        {/* Sidebar */}
        <nav className="w-48 bg-gray-800 text-white p-4">
          <ul>
            {sections.map(s => (
              <li
                key={s}
                onClick={() => setActiveSection(s)}
                className={`cursor-pointer py-2 px-3 rounded mb-1 ${
                  activeSection === s ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`}
              >
                {s}
              </li>
            ))}
          </ul>
        </nav>

        {/* Main content */}
        <main className="flex-1 overflow-auto p-6">{renderSection()}</main>
      </div>
    </div>
  )
}

export default CRM

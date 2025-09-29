import React, { useState } from "react";
import { dummyClients } from "../data/dummyClients";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Clients = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("name");

  const clientsPerPage = 5;

  // filtriranje
  const filteredClients = dummyClients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  // sortiranje
  const sortedClients = [...filteredClients].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "visits") return b.totalVisits - a.totalVisits;
    return 0;
  });

  // paginacija
  const indexOfLastClient = currentPage * clientsPerPage;
  const indexOfFirstClient = indexOfLastClient - clientsPerPage;
  const currentClients = sortedClients.slice(
    indexOfFirstClient,
    indexOfLastClient
  );
  const totalPages = Math.ceil(sortedClients.length / clientsPerPage);

  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold">Clients</h2>
          <p className="text-gray-400">Manage your client database</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700">
          + Add Client
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search clients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-1/3"
        />

        <div className="flex gap-3">
          <select
            className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none"
          >
            <option>All Clients</option>
            <option>Frequent</option>
            <option>Inactive</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none"
          >
            <option value="name">Sort by Name</option>
            <option value="visits">Sort by Visits</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto bg-gray-900 rounded-xl shadow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800 text-gray-300">
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Last Visit</th>
              <th className="px-6 py-3">Total Visits</th>
              <th className="px-6 py-3">Favorite Service</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentClients.map((c) => (
              <tr
                key={c.id}
                className="border-b border-gray-700 hover:bg-gray-800 transition"
              >
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-gray-400">
                    👤
                  </div>
                  {c.name}
                </td>
                <td className="px-6 py-4">{c.phone}</td>
                <td className="px-6 py-4">{c.lastVisit}</td>
                <td className="px-6 py-4">{c.totalVisits}</td>
                <td className="px-6 py-4">{c.favoriteService}</td>
                <td className="px-6 py-4 flex gap-3 text-blue-400">
                  <button className="hover:underline">Edit</button>
                  <button className="hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-6 text-gray-400">
        <p>
          Showing {indexOfFirstClient + 1}-
          {Math.min(indexOfLastClient, sortedClients.length)} of{" "}
          {sortedClients.length} clients
        </p>
        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-2 py-1 rounded-md bg-gray-800 disabled:opacity-50"
          >
            <ChevronLeft size={16} />
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-md ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-2 py-1 rounded-md bg-gray-800 disabled:opacity-50"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Clients;

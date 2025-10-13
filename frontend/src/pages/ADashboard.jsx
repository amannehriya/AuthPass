import React from 'react'

function ADashboard() {
  return (
   <>
    {/* Topbar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Dashboard</h2>
          <div className="flex items-center gap-3">
            <img
              src="#"
              alt="Admin"
              className="rounded-full w-10 h-10"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {[
            { label: "Total Passes", value: "1,250" },
            { label: "Verified", value: "1,100" },
            { label: "Invalid", value: "30" },
            { label: "Pending", value: "120" },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white rounded-xl p-5 shadow hover:shadow-md transition"
            >
              <p className="text-gray-500 text-sm">{card.label}</p>
              <h3 className="text-2xl font-semibold mt-1">{card.value}</h3>
            </div>
          ))}
        </div>

        {/* Recent Verifications Table */}
        <div className="bg-white rounded-xl shadow p-5">
          <h3 className="text-lg font-semibold mb-4">Recent Pass Verifications</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b text-gray-600">
                  <th className="p-3">Pass ID</th>
                  <th className="p-3">Attendee</th>
                  <th className="p-3">Event</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "PASS123",
                    name: "Aman Nehriya",
                    event: "Tech Summit 2025",
                    status: "Valid",
                    time: "10:42 AM",
                  },
                  {
                    id: "PASS124",
                    name: "Riya Sharma",
                    event: "Startup Expo",
                    status: "Used",
                    time: "10:40 AM",
                  },
                  {
                    id: "PASS125",
                    name: "Arjun Singh",
                    event: "AI Conference",
                    status: "Invalid",
                    time: "10:38 AM",
                  },
                ].map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-3">{item.id}</td>
                    <td className="p-3">{item.name}</td>
                    <td className="p-3">{item.event}</td>
                    <td
                      className={`p-3 font-medium ${
                        item.status === "Valid"
                          ? "text-green-600"
                          : item.status === "Used"
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {item.status}
                    </td>
                    <td className="p-3">{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className='bg-green-200 h-1/2'>a
        <div>aman</div>
        </div>
   </>
  )
}

export default ADashboard
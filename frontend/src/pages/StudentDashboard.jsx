import React from "react"
import { Link } from "react-router-dom"

const StudentDashboard = () => {
  const stats = [
    {
      title: "Total Complaints",
      count: "12",
      icon: "📋",
      color: "bg-cyan-100",
      text: "text-cyan-600",
    },
    {
      title: "Pending",
      count: "04",
      icon: "⏳",
      color: "bg-yellow-100",
      text: "text-yellow-600",
    },
    {
      title: "In Progress",
      count: "03",
      icon: "🔄",
      color: "bg-indigo-100",
      text: "text-indigo-600",
    },
    {
      title: "Resolved",
      count: "05",
      icon: "✅",
      color: "bg-green-100",
      text: "text-green-600",
    },
  ];

  const complaints = [
    {
      id: "CMP001",
      title: "Computer Lab Internet Issue",
      department: "Computer",
      date: "28 Dec 2026",
      status: "Pending",
    },
    {
      id: "CMP002",
      title: "Classroom Fan Not Working",
      department: "Electrical",
      date: "26 Dec 2026",
      status: "In Progress",
    },
    {
      id: "CMP003",
      title: "Library Maintenance Issue",
      department: "Library",
      date: "24 Dec 2026",
      status: "Resolved",
    },
  ];

  const statusColors = {
    Pending: "bg-yellow-100 text-yellow-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-10">

          <div>
            <p className="text-blue-600 font-semibold text-sm mb-2">
              STUDENT PORTAL
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Welcome Back, Student!
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your complaints and track their progress.
            </p>
          </div>

          <Link
            to="/submit-complaint"
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            + Submit Complaint
          </Link>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition"
            >
              <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center text-2xl mb-5`}>
                {item.icon}
              </div>

              <h2 className={`text-3xl font-bold ${item.text}`}>
                {item.count}
              </h2>

              <p className="text-gray-500 mt-2 text-sm">
                {item.title}
              </p>
            </div>
          ))}

        </div>

        {/* Quick Actions */}
        <div className="mb-10">

          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <Link
              to="/submit-complaint"
              className="bg-white p-6 rounded-xl border hover:border-blue-500 hover:shadow-md transition"
            >
              <span className="text-3xl">📝</span>
              <h3 className="font-bold text-gray-800 mt-4">
                Submit New Complaint
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Report a new campus issue.
              </p>
            </Link>

            <Link
              to="/my-complaints"
              className="bg-white p-6 rounded-xl border hover:border-blue-500 hover:shadow-md transition"
            >
              <span className="text-3xl">📋</span>
              <h3 className="font-bold text-gray-800 mt-4">
                My Complaints
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Track your complaint status.
              </p>
            </Link>

            <Link
              to="/student-profile"
              className="bg-white p-6 rounded-xl border hover:border-blue-500 hover:shadow-md transition"
            >
              <span className="text-3xl">👤</span>
              <h3 className="font-bold text-gray-800 mt-4">
                My Profile
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                View your personal details.
              </p>
            </Link>

          </div>
        </div>

        {/* Recent Complaints */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">
              Recent Complaints
            </h2>

            <Link
              to="/my-complaints"
              className="text-blue-600 text-sm font-semibold hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="p-4">Complaint ID</th>
                  <th className="p-4">Complaint</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint.id} className="border-t hover:bg-gray-50">

                    <td className="p-4 text-blue-600 font-semibold">
                      {complaint.id}
                    </td>

                    <td className="p-4 text-gray-700">
                      {complaint.title}
                    </td>

                    <td className="p-4 text-gray-600">
                      {complaint.department}
                    </td>

                    <td className="p-4 text-gray-600 text-sm">
                      {complaint.date}
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[complaint.status]}`}>
                        {complaint.status}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  )
}

export default StudentDashboard
import React from "react";
import { Link } from "react-router-dom";

const departments = [
  {
    icon: "💻",
    name: "Computer Department",
    desc: "Computer labs, internet and technical issues.",
  },
  {
    icon: "⚡",
    name: "Electrical Department",
    desc: "Lighting, electrical equipment and power issues.",
  },
  {
    icon: "💧",
    name: "Water Department",
    desc: "Water supply, leakage and drinking water issues.",
  },
  {
    icon: "🧹",
    name: "Cleanliness Department",
    desc: "Classroom cleaning and campus hygiene issues.",
  },
  {
    icon: "🏫",
    name: "Infrastructure Department",
    desc: "Classroom, furniture and building maintenance.",
  },
  {
    icon: "📶",
    name: "Wi-Fi & Network Department",
    desc: "Internet connectivity and network-related issues.",
  },
];

const Departments = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-16 px-6 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">
          Campus Departments
        </h1>

        <p className="text-blue-100 max-w-2xl mx-auto">
          Explore different campus departments and
          report issues related to college facilities.
        </p>
      </section>

      {/* Department Cards */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">
            Our Departments
          </h2>

          <p className="text-gray-500 mt-3">
            Select a department to report your complaint.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {departments.map((dept, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-3xl mb-6">
                {dept.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {dept.name}
              </h3>

              <p className="text-gray-500 text-sm leading-6 mb-6">
                {dept.desc}
              </p>

              <Link
                to="/submit-complaint"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Report Complaint →
              </Link>

            </div>
          ))}

        </div>
      </section>

      {/* Bottom Section */}
      <section className="bg-blue-50 py-12 px-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Facing a Campus Issue?
        </h2>

        <p className="text-gray-600 mb-6">
          Submit your complaint and help us improve campus facilities.
        </p>

        <Link
          to="/submit-complaint"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
        >
          Submit Complaint
        </Link>
      </section>

    </div>
  );
};

export default Departments;
import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            About Our Project
          </h1>

          <p className="text-slate-500 mt-3">
            Smart Campus Complaint Management System
          </p>
        </div>

        {/* Overview */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">
            Project Overview
          </h2>

          <p className="text-slate-600 leading-7">
            Smart Campus Complaint Management System is a web-based
            application that helps students and staff report campus
            problems easily. Users can submit complaints and track
            their status online.
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-5">
            Our Objectives
          </h2>

          <ul className="space-y-3 text-slate-600">
            <li>✓ Easy online complaint submission</li>
            <li>✓ Track complaint status</li>
            <li>✓ Improve communication between students and admin</li>
            <li>✓ Maintain complaint records digitally</li>
          </ul>
        </div>

        {/* Technologies */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-semibold text-blue-700 mb-5">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              "React.js",
              "Tailwind CSS",
              "Node.js",
              "Express.js",
              "MongoDB",
              "JWT Authentication",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
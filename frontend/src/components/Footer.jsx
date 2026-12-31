import React from "react"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Smart Campus
          </h2>

          <p className="text-sm leading-7 text-gray-400">
            A smart platform designed to simplify campus
            complaint management and improve communication
            between students and departments.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-400 transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
            <li><Link to="/login" className="hover:text-blue-400 transition">Login</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Our Services
          </h3>

          <ul className="space-y-3 text-sm">
            <li>Complaint Submission</li>
            <li>Department Management</li>
            <li>Complaint Tracking</li>
            <li>Status Notifications</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Contact Us
          </h3>

          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <span>📍</span>
              <span>College Campus, Maharashtra, India</span>
            </li>

            <li className="flex gap-3">
              <span>📧</span>
              <span>support@smartcampus.com</span>
            </li>

            <li className="flex gap-3">
              <span>📞</span>
              <span>+91 XXXXX XXXXX</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">

          <p className="text-sm text-gray-400">
            © 2026 Smart Campus. All Rights Reserved.
          </p>

          <p className="text-sm text-gray-400">
            Designed for a Smarter Campus.
          </p>

        </div>
      </div>

    </footer>
  )
}

export default Footer
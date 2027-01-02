import React from "react"
import { Link, NavLink } from "react-router-dom"

const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ]

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3">

          {/* Smart Campus Building Icon */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.5)]">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              className="w-8 h-8 drop-shadow-md"
            >
              <path d="M12 3L2 11h2v9h6v-6h4v6h6v-9h2L12 3z" />
              <path
                d="M9 9h2v2H9zm4 0h2v2h-2z"
                fill="#38bdf8"
              />
            </svg>

          </div>

          {/* Brand Name */}
          <div>
            <h1 className="text-xl font-extrabold text-gray-800 tracking-tight">
              Smart<span className="text-cyan-500">Campus</span>
            </h1>

            <p className="text-[10px] font-bold text-gray-500 tracking-[3px] uppercase">
              Complaint Management System
            </p>
          </div>

        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">

          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end
              className={({ isActive }) =>
                `font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-cyan-500"
                    : "text-gray-600 hover:text-cyan-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

        </div>

        {/* Login & Register Buttons */}
        <div className="flex items-center gap-3">

          <Link
            to="/login"
            className="px-5 py-2.5 text-cyan-600 border border-cyan-700 rounded-xl font-semibold hover:bg-blue-50 hover:shadow-md transition-all duration-300"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            Register
          </Link>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
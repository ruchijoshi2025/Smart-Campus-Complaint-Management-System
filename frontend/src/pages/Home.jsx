import React from "react"
import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 via-white to-indigo-50 min-h-[600px] flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <span className="inline-block bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Smart Campus Solution
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Your Campus,
              <span className="text-cyan-500"> Your Voice, </span>
              Our Responsibility.
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              A smarter way to report campus issues, track complaints,
              and connect with the right department.
              Making campus life better through transparency and technology.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/login"
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Submit a Complaint
              </Link>

              <Link
                to="/about"
                className="px-5 py-2.5 text-cyan-600 border border-cyan-700 rounded-xl font-semibold hover:bg-blue-50 hover:shadow-md transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex justify-center">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full">

              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🏫</span>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                A Better Campus Experience
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
                Report problems, stay updated and get solutions
                through a simple and organized complaint system.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <p className="text-gray-700">Easy Complaint Submission</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <p className="text-gray-700">Department-wise Assignment</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <p className="text-gray-700">Complaint Status Tracking</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <span className="text-cyan-600 font-semibold uppercase tracking-wider text-sm">
              About Our System
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Making Campus Management Smarter
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto mt-4 leading-relaxed">
              Smart Campus Complaint Management System provides a
              centralized platform where students can report campus
              issues and departments can manage them efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-8 bg-blue-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-4xl mb-5">📝</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Easy Reporting
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Students can easily submit complaints with
                relevant details through a simple platform.
              </p>
            </div>

            <div className="p-8 bg-indigo-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-4xl mb-5">🏢</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Department Management
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Complaints are assigned to the appropriate
                departments for effective management.
              </p>
            </div>

            <div className="p-8 bg-sky-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-4xl mb-5">📊</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Status Tracking
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Students can track complaint progress and
                stay informed about updates.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <span className="text-cyan-600 font-semibold uppercase tracking-wider text-sm">
              Simple Process
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              How It Works
            </h2>

            <p className="text-gray-600 mt-4">
              Four simple steps to resolve campus complaints.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition">
              <span className="text-cyan-600 text-3xl font-bold">01</span>
              <h3 className="text-lg font-bold mt-5 mb-3">
                Register / Login
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Login to the system using your account credentials.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition">
              <span className="text-cyan-600 text-3xl font-bold">02</span>
              <h3 className="text-lg font-bold mt-5 mb-3">
                Submit Complaint
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Describe the issue and select the complaint category.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition">
              <span className="text-cyan-600 text-3xl font-bold">03</span>
              <h3 className="text-lg font-bold mt-5 mb-3">
                Department Review
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The assigned department reviews and handles the complaint.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition">
              <span className="text-cyan-600 text-3xl font-bold">04</span>
              <h3 className="text-lg font-bold mt-5 mb-3">
                Track Resolution
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Check complaint status and view resolution updates.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <span className="text-cyan-600 font-semibold uppercase tracking-wider text-sm">
              Our Departments
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Departments We Serve
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Complaints are managed by dedicated departments
              to ensure organized and efficient solutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {[
              {
                icon: "💻",
                name: "Computer Department",
                desc: "Computer labs, internet and technical issues."
              },
              {
                icon: "⚡",
                name: "Electrical Department",
                desc: "Lighting, electrical equipment and power issues."
              },
              {
                icon: "🏗️",
                name: "Civil Department",
                desc: "Building maintenance and infrastructure issues."
              },
              {
                icon: "📚",
                name: "Library Department",
                desc: "Library facilities, books and reading room issues."
              },
              {
                icon: "🏢",
                name: "Administration",
                desc: "Administrative services and student-related issues."
              },
              {
                icon: "🔧",
                name: "Maintenance Department",
                desc: "General repairs, cleanliness and campus facilities."
              }
            ].map((dept, index) => (
              <div
                key={index}
                className="group p-7 border border-gray-200 rounded-2xl hover:border-blue-500 hover:shadow-xl transition duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-3xl mb-5 group-hover:bg-blue-100 transition">
                  {dept.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {dept.name}
                </h3>

                <p className="text-gray-600 leading-relaxed text-sm">
                  {dept.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* Why Choose Us Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <span className="text-cyan-600 font-semibold uppercase tracking-wider text-sm">
              Our Advantages
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Why Choose Smart Campus?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">

            {[
              {
                icon: "🚀",
                title: "Easy to Use",
                desc: "Simple and user-friendly complaint submission."
              },
              {
                icon: "🔍",
                title: "Transparency",
                desc: "Clear complaint status and progress updates."
              },
              {
                icon: "🎯",
                title: "Proper Assignment",
                desc: "Complaints assigned to relevant departments."
              },
              {
                icon: "🔔",
                title: "Notifications",
                desc: "Stay informed about complaint updates."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-7 rounded-2xl text-center shadow-sm hover:shadow-lg transition"
              >
                <div className="text-4xl mb-5">
                  {item.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
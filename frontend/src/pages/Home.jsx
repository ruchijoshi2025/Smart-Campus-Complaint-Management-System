import React from "react";
import { Link } from "react-router-dom";

const departments = [
  { icon: "💻", name: "Computer Department", desc: "Computer labs, internet and technical issues." },
  { icon: "⚡", name: "Electrical Department", desc: "Lighting, electrical equipment and power issues." },
  { icon: "🏗️", name: "Civil Department", desc: "Building maintenance and infrastructure issues." },
  { icon: "📚", name: "Library Department", desc: "Library facilities, books and reading room issues." },
  { icon: "🏢", name: "Administration", desc: "Administrative services and student-related issues." },
  { icon: "🔧", name: "Maintenance Department", desc: "General repairs, cleanliness and campus facilities." },
];

const steps = [
  { number: "01", icon: "👤", title: "Register / Login", desc: "Login to the system using your account credentials." },
  { number: "02", icon: "📝", title: "Submit Complaint", desc: "Describe the issue and select the complaint category." },
  { number: "03", icon: "🏢", title: "Department Review", desc: "The assigned department reviews and handles the complaint." },
  { number: "04", icon: "📊", title: "Track Resolution", desc: "Check complaint status and view resolution updates." },
];

const advantages = [
  { icon: "🚀", title: "Easy to Use", desc: "Simple and user-friendly complaint submission." },
  { icon: "🔍", title: "Transparency", desc: "Clear complaint status and progress updates." },
  { icon: "🎯", title: "Proper Assignment", desc: "Complaints assigned to relevant departments." },
  { icon: "🔔", title: "Notifications", desc: "Stay informed about complaint updates." },
];

const Home = () => {
  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* HERO SECTION */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-white to-indigo-50 px-6 py-20 lg:px-20 lg:py-28">

        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-indigo-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>

            <span className="inline-block rounded-full border border-blue-100 bg-blue-100/70 px-4 py-2 text-xs font-semibold tracking-wide text-blue-700">
              ✦ Smart Campus Solution
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Your Campus,
              <span className="text-blue-600"> Your Voice,</span>
              <br />
              Our Responsibility.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
              A smarter way to report campus issues, track complaints,
              and connect with the right department.
              Making campus life better through transparency and technology.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/login"
                className="rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                Submit a Complaint →
              </Link>

              <Link
                to="/about"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-600 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600"
              >
                Learn More →
              </Link>

            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
              <span>✓ Easy Complaint Submission</span>
              <span>✓ Transparent Tracking</span>
            </div>

          </div>

          {/* RIGHT CARD */}
          <div className="relative mx-auto w-full max-w-md">

            <div className="absolute -inset-5 rounded-3xl bg-blue-100/70 blur-2xl" />

            <div className="relative rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/70 transition duration-300 hover:-translate-y-2">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
                🏫
              </div>

              <h2 className="text-2xl font-bold text-slate-800">
                A Better Campus Experience
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Report problems, stay updated and get solutions
                through a simple and organized complaint system.
              </p>

              <div className="my-6 h-px bg-slate-100" />

              {[
                "Easy Complaint Submission",
                "Department-wise Assignment",
                "Complaint Status Tracking",
              ].map((item) => (
                <div key={item} className="mb-5 flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-50 text-sm font-bold text-green-600">
                    ✓
                  </span>
                  <span className="text-sm font-medium text-slate-600">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-6 py-20 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              About Our System
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Making Campus Management
              <span className="text-blue-600"> Smarter.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Smart Campus Complaint Management System provides a
              centralized platform where students can report campus
              issues and departments can manage them efficiently.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {[
              ["📝", "Easy Reporting", "Students can easily submit complaints with relevant details through a simple platform."],
              ["🏢", "Department Management", "Complaints are assigned to the appropriate departments for effective management."],
              ["📊", "Status Tracking", "Students can track complaint progress and stay informed about updates."],
            ].map(([icon, title, desc]) => (

              <div
                key={title}
                className="rounded-xl border border-slate-100 bg-white p-8 shadow-md shadow-slate-100 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
                  {icon}
                </div>

                <h3 className="text-xl font-bold text-slate-800">{title}</h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">{desc}</p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="process" className="bg-slate-50 px-6 py-20 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Simple Process
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              How It <span className="text-blue-600">Works.</span>
            </h2>

            <p className="mt-4 text-slate-500">
              Four simple steps to resolve campus complaints.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => (

              <div
                key={step.number}
                className="rounded-xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >

                <div className="flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-blue-100">
                    {step.number}
                  </span>

                  <span className="text-3xl">{step.icon}</span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-slate-800">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section id="departments" className="px-6 py-20 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Our Departments
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Departments <span className="text-blue-600">We Serve.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
              Complaints are managed by dedicated departments
              to ensure organized and efficient solutions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {departments.map((dept) => (

              <div
                key={dept.name}
                className="group rounded-xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl transition group-hover:bg-blue-100">
                  {dept.icon}
                </div>

                <h3 className="text-lg font-bold text-slate-800">
                  {dept.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {dept.desc}
                </p>

                <div className="mt-5 text-right font-semibold text-blue-600">
                  ↗
                </div>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="features" className="bg-blue-50/60 px-6 py-20 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Our Advantages
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Why Choose <span className="text-blue-600">Smart Campus?</span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {advantages.map((item) => (

              <div
                key={item.title}
                className="rounded-xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
                  {item.icon}
                </div>

                <h3 className="text-lg font-bold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.desc}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-6 py-20 lg:px-20">
        <div className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-14 text-center text-white shadow-xl shadow-blue-200 sm:px-12">

          <h2 className="text-3xl font-bold sm:text-4xl">
            Your Campus, Your Voice!
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
            Help make your campus better by reporting issues
            through our Smart Campus Complaint Management System.
          </p>

          <Link
            to="/login"
            className="mt-8 inline-block rounded-lg bg-white px-7 py-3.5 font-bold text-blue-600 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Submit Your Complaint →
          </Link>

        </div>
      </section>

    </main>
  );
};

export default Home;
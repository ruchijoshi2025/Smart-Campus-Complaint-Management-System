import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been recorded in this demo form.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email Us",
      detail: "Contact your college administration",
      color: "bg-blue-50",
    },
    {
      icon: "📞",
      title: "Call Us",
      detail: "Connect with the campus support team",
      color: "bg-indigo-50",
    },
    {
      icon: "📍",
      title: "Our Location",
      detail: "Your College Campus",
      color: "bg-sky-50",
    },
  ];

  const faqs = [
    {
      question: "How can I submit a complaint?",
      answer:
        "Login to your account, open the complaint section, fill in the required details and submit your complaint.",
    },
    {
      question: "How can I track my complaint?",
      answer:
        "After logging in, visit your complaint dashboard to check the current status of your complaint.",
    },
    {
      question: "Who handles submitted complaints?",
      answer:
        "Complaints are assigned to the relevant department for review and resolution.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-white to-indigo-50 px-6 py-20 lg:px-20">

        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-indigo-100 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">

          <span className="inline-block rounded-full border border-blue-100 bg-blue-100/70 px-5 py-2 text-xs font-bold uppercase tracking-widest text-blue-700">
            Get In Touch
          </span>

          <h1 className="mt-6 text-4xl font-extrabold text-slate-900 sm:text-5xl lg:text-6xl">
            Contact <span className="text-blue-600">Us.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500">
            Have a question or need assistance?
            We are here to help you with your campus-related queries.
            Get in touch with our support team.
          </p>

          <div className="mt-7 text-sm text-slate-500">
            Home <span className="mx-2 text-blue-500">/</span>
            <span className="font-semibold text-blue-600">Contact</span>
          </div>

        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-6 py-16 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              We'd Love to <span className="text-blue-600">Hear From You.</span>
            </h2>

            <p className="mt-4 text-slate-500">
              Reach out to us for any questions or assistance.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {contactInfo.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-md shadow-slate-100 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >

                <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} text-3xl transition group-hover:scale-110`}>
                  {item.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-slate-500">
                  {item.detail}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-slate-50 px-6 py-20 lg:px-20">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>

            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Send Us a Message
            </span>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900">
              Let's Start a
              <span className="block text-blue-600">
                Conversation.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-slate-500">
              Your feedback and questions are important to us.
              Fill out the contact form and share your message
              with our campus support team.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                  ✓
                </div>
                <p className="text-sm font-medium text-slate-600">
                  Quick and easy communication
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                  ✓
                </div>
                <p className="text-sm font-medium text-slate-600">
                  Support for campus-related queries
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                  ✓
                </div>
                <p className="text-sm font-medium text-slate-600">
                  Student-friendly complaint assistance
                </p>
              </div>

            </div>

          </div>

          {/* FORM */}
          <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-9">

            <h3 className="text-2xl font-bold text-slate-900">
              Send Your Message
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Please fill in the details below.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter message subject"
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                Send Message →
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="px-6 py-20 lg:px-20">

        <div className="mx-auto max-w-4xl">

          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Frequently Asked Questions
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              How Can We <span className="text-blue-600">Help You?</span>
            </h2>
          </div>

          <div className="space-y-5">

            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800">
                  {faq.question}

                  <span className="text-xl text-blue-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>

              </details>
            ))}

          </div>
        </div>
      </section>

    </main>
  );
};

export default Contact;
import React, { useState } from "react"

const SubmitComplaint = () => {
  const [formData, setFormData] = useState({
    title: "",
    department: "",
    category: "",
    location: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Complaint Details:", formData);
    console.log("Uploaded Image:", image);

    alert("Complaint submitted successfully!");

    setFormData({
      title: "",
      department: "",
      category: "",
      location: "",
      description: "",
    });

    setImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">

      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">
            Student Portal
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Submit a Complaint
          </h1>

          <p className="text-gray-500 mt-3">
            Report your campus issue and help us improve campus facilities.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-gray-100">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Complaint Title */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Complaint Title *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter complaint title"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Department & Category */}
            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Select Department *
                </label>

                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose Department</option>
                  <option value="Computer">Computer Department</option>
                  <option value="Electrical">Electrical Department</option>
                  <option value="Civil">Civil Department</option>
                  <option value="Library">Library Department</option>
                  <option value="Administration">Administration</option>
                  <option value="Maintenance">Maintenance Department</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Complaint Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose Category</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Technical Issue">Technical Issue</option>
                  <option value="Electrical Issue">Electrical Issue</option>
                  <option value="Cleanliness">Cleanliness</option>
                  <option value="Academic">Academic</option>
                  <option value="Other">Other</option>
                </select>
              </div>

            </div>

            {/* Location */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Complaint Location *
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Example: Computer Lab, Room No. 101"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Complaint Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Describe your complaint in detail..."
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Upload Image (Optional)
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-600 file:font-semibold"
              />

              <p className="text-xs text-gray-400 mt-2">
                Upload an image related to your complaint.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">

              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Submit Complaint
              </button>

              <button
                type="reset"
                onClick={() => {
                  setFormData({
                    title: "",
                    department: "",
                    category: "",
                    location: "",
                    description: "",
                  });
                  setImage(null);
                }}
                className="px-5 py-2.5 text-cyan-600 border border-cyan-700 rounded-xl font-semibold hover:bg-blue-50 hover:shadow-md transition-all duration-300"
              >
                Reset Form
              </button>

            </div>

          </form>
        </div>

      </div>
    </div>
  )
}

export default SubmitComplaint
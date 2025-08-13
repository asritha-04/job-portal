import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { FaCamera } from "react-icons/fa"; // Profile update icon
import { assets } from "../assets/assets";

const AddJob = () => {
  const { jobs, setJobs } = useContext(AppContext);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    level: "",
    companyName: "",
    description: "",
    salary: "",
    category: "",
    companyImage: null,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      companyImage: e.target.files[0],
    });
  };

  const handleAddJob = (e) => {
    e.preventDefault();

    if (!formData.companyImage) {
      alert("Please upload a company image.");
      return;
    }

    const imageURL = URL.createObjectURL(formData.companyImage);

    const newJob = {
      _id: Date.now().toString(),
      title: formData.title,
      location: formData.location,
      level: formData.level,
      companyId: {
        _id: "company_" + Date.now(),
        name: formData.companyName,
        email: `${formData.companyName.toLowerCase()}@demo.com`,
        image: imageURL,
      },
      description: `<p>${formData.description}</p>`,
      salary: parseInt(formData.salary),
      date: Date.now(),
      category: formData.category,
    };

    setJobs([...jobs, newJob]);

    setFormData({
      title: "",
      location: "",
      level: "",
      companyName: "",
      description: "",
      salary: "",
      category: "",
      companyImage: null,
    });
  };

  return (
    <div className="max-w-5xl mx-auto my-12 px-4">
      {/* Add Job Form */}
      <form
        onSubmit={handleAddJob}
        className="bg-gradient-to-r from-indigo-50 to-white shadow-xl rounded-2xl p-8 border border-gray-200 mb-12"
      >
        <h2 className="text-2xl font-extrabold text-indigo-700 mb-6 flex items-center gap-2">
          ➕ Add New Job
        </h2>

        {/* Job Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} className="border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
          <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} className="border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
          <input type="text" name="level" placeholder="Level (e.g., Senior Level)" value={formData.level} onChange={handleChange} className="border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
          <input type="text" name="companyName" placeholder="Company Name" value={formData.companyName} onChange={handleChange} className="border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
          <input type="number" name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} className="border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
          <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} className="border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
        </div>

        {/* Profile Image Upload */}
        <div className="mt-8 flex flex-col items-center">
          <label htmlFor="companyImage" className="relative group cursor-pointer">
            {/* Circle image container */}
            <div className="w-32 h-32 rounded-full border-4 border-indigo-300 bg-gray-100 shadow-lg flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105">
              {formData.companyImage ? (
                <img
                  src={URL.createObjectURL(formData.companyImage)}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img src={assets.profile_upload_icon} />
              )}
            </div>

            {/* Camera icon overlay */}
            <div className="absolute bottom-2 right-2 bg-indigo-600 p-2 rounded-full shadow-lg group-hover:bg-indigo-700 transition-all duration-300">
              <FaCamera className="text-white text-lg" />
            </div>
          </label>

          <input
            id="companyImage"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <p className="mt-2 text-sm text-gray-500">Click the icon to upload a company logo</p>
        </div>

        {/* Job Description */}
        <textarea name="description" placeholder="Job Description" value={formData.description} onChange={handleChange} className="border p-3 rounded-lg w-full mt-6 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" rows="5" required />

        {/* Submit Button */}
        <button type="submit" className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-transform transform hover:scale-105 shadow-md font-semibold">
          🚀 Add Job
        </button>
      </form>
    </div>
  );
};

export default AddJob;

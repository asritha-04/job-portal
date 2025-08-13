import React from "react";
import { useNavigate } from "react-router-dom";
import { manageJobsData } from "../assets/assets";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ManageJobs = () => {
  const navigate = useNavigate();

  const handleAddJob = () => {
    navigate("/dashboard/add-job");
  };

  return (
    <>
      <Navbar />
      <div className="p-6">
        {/* Header with button */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Manage Jobs</h2>
          <button
            onClick={handleAddJob}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow-md transition"
          >
            + Add New Job
          </button>
        </div>

        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="w-full text-sm text-left text-gray-600 border border-gray-200">
            <thead className="bg-blue-600 text-white uppercase text-xs tracking-wider">
              <tr>
                <th scope="col" className="px-6 py-3">Job Title</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Location</th>
                <th scope="col" className="px-6 py-3">Applicants</th>
                <th scope="col" className="px-6 py-3">Visible</th>
              </tr>
            </thead>
            <tbody>
              {manageJobsData.map((job, index) => (
                <tr
                  key={job._id}
                  className={`hover:bg-blue-50 transition ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-gray-900">{job.title}</td>
                  <td className="px-6 py-4">{new Date(job.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{job.location}</td>
                  <td className="px-6 py-4">{job.applicants}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                      Yes
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
    </>
  );
};

export default ManageJobs;

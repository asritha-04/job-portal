import React from "react";
import { viewApplicationsPageData } from "../assets/assets"; // assuming you moved data to assets
import profile_img from "../assets/profile_img.png"; // update the path accordingly

const ViewApplications = () => {
  return (
    <div className="p-6">
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="w-full text-sm text-left text-gray-600 border border-gray-200">
          <thead className="bg-blue-600 text-white uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-3">User Name</th>
              <th className="px-6 py-3">Job Title</th>
              <th className="px-6 py-3">Location</th>
              <th className="px-6 py-3">Resume</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {viewApplicationsPageData.map((app, index) => (
              <tr
                key={app._id}
                className={`hover:bg-blue-50 transition ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                {/* User Name with image */}
                <td className="px-6 py-4 flex items-center gap-3">
                  <img
                    src={app.imgSrc || profile_img}
                    alt={app.name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-300"
                  />
                  <span className="font-medium text-gray-900">{app.name}</span>
                </td>

                {/* Job Title */}
                <td className="px-6 py-4">{app.jobTitle}</td>

                {/* Location */}
                <td className="px-6 py-4">{app.location}</td>

                {/* Resume Link (Dummy for now) */}
                <td className="px-6 py-4">
                  <a
                    href="#"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    View Resume
                  </a>
                </td>

                {/* Action Buttons */}
                <td className="px-6 py-4 flex gap-2">
                  <button className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded">
                    Accept
                  </button>
                  <button className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded">
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;

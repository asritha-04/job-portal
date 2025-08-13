import React from 'react';
import { useNavigate } from 'react-router-dom';

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col justify-between group">
      <div>
        <h4 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300">
          {job.title}
        </h4>
        <p className="text-gray-600 mb-1">
          <span className="font-semibold text-gray-800">Category:</span> {job.category}
        </p>
        <p className="text-gray-600 mb-1">
          <span className="font-semibold text-gray-800">Location:</span> {job.location}
        </p>
        <p className="text-gray-600">
          <span className="font-semibold text-gray-800">Level:</span> {job.level}
        </p>
      </div>

      <div className="mt-6 flex justify-between items-center flex-wrap gap-4">
        <button
            onClick={() => {
                navigate(`/apply-job/${job._id}`, { state: { job } });
                scrollTo(0, 0);
            }}
            className="flex-1 min-w-[120px] px-5 py-2 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition text-sm font-medium"
            >
            Apply
        </button>

        <button
          onClick={() => {
                navigate(`/apply-job/${job._id}`, { state: { job } });
                scrollTo(0, 0);
            }}
          className="flex-1 min-w-[120px] px-5 py-2 border border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition text-sm font-medium"
        >
          Learn More
        </button>
      </div>
    </div>
  );
};

export default JobCard;

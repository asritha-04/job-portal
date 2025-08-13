import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import parse from 'html-react-parser';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import {
  MapPin,
  Briefcase,
  TrendingUp,
  CalendarDays,
  IndianRupee,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard'; // ✅ Import JobCard

const ApplyJob = () => {
  const { id } = useParams();
  const { jobs } = useAppContext();
  const [jobData, setJobData] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);

  useEffect(() => {
    const data = jobs.find((job) => job._id === id);
    if (data) {
      setJobData(data);

      // Related jobs: same company but different job id
      const related = jobs.filter(
        (job) => job.companyName === data.companyName && job._id !== id
      );
      setRelatedJobs(related);
    }
  }, [id, jobs]);

  if (!jobData)
    return (
      <div className="text-center mt-10 text-gray-600">
        Loading job details...
      </div>
    );

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">

          {/* --- Job Details Box --- */}
          <div className="flex-1 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-indigo-600 text-white px-6 py-6 border-b border-indigo-500">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={assets.company_icon}
                    alt="Company Logo"
                    className="h-14 w-14 object-contain bg-white p-1 rounded-full shadow-md"
                  />
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold">
                      {jobData.companyName || 'Company Name'}
                    </h2>
                    <p className="text-sm sm:text-base flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {jobData.title} · {jobData.location}
                    </p>
                    <p className="text-sm sm:text-base flex items-center gap-1 mt-1">
                      CTC:
                      <IndianRupee className="w-4 h-4" />
                      {jobData.salary || 'Not specified'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button className="px-6 py-2 bg-white text-indigo-600 rounded-full font-medium hover:bg-indigo-100 transition">
                    Apply Now
                  </button>
                  <div className="text-sm text-white flex items-center gap-1">
                    <CalendarDays className="w-4 h-4" />
                    {jobData.postedDate || 'Recently posted'}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-8">
              <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
                Job Details
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 mb-10">
                <div className="flex items-start gap-3">
                  <Briefcase className="mt-1 text-indigo-500" />
                  <div>
                    <div className="text-sm text-gray-500">Category</div>
                    <div className="font-medium text-base">{jobData.category}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 text-indigo-500" />
                  <div>
                    <div className="text-sm text-gray-500">Location</div>
                    <div className="font-medium text-base">{jobData.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <TrendingUp className="mt-1 text-indigo-500" />
                  <div>
                    <div className="text-sm text-gray-500">Level</div>
                    <div className="font-medium text-base">{jobData.level}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IndianRupee className="mt-1 text-indigo-500" />
                  <div>
                    <div className="text-sm text-gray-500">Salary</div>
                    <div className="font-medium text-base">
                      {jobData.salary || 'Not specified'}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-2 font-semibold">Job Description</div>
                <div className="text-base font-normal text-gray-800 leading-relaxed space-y-2">
                  {jobData.description ? parse(jobData.description) : 'No description available.'}
                </div>
              </div>
            </div>

            <div className="px-6 pb-8 flex justify-end">
              <button className="px-6 py-3 bg-indigo-600 text-white text-sm font-medium rounded-full shadow-md hover:bg-indigo-700 transition">
                Submit Application
              </button>
            </div>
          </div>

          {/* --- Related Jobs Sidebar --- */}
          <div className="w-full lg:w-80">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Related Jobs at {jobData.companyName}
            </h3>
            {relatedJobs.length === 0 ? (
              <p className="text-gray-500 text-sm">No related jobs available.</p>
            ) : (
              <div className="space-y-4">
                {relatedJobs.slice(0, 5).map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}

              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ApplyJob;

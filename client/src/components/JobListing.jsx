import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

import { X } from 'lucide-react';
import JobCard from './JobCard';

const JobListing = () => {
  const { jobs } = useAppContext();

  const { searchFilter, setSearchFilter, isSearched } = useAppContext();

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6; // Change this to adjust jobs per page

  const categories = [...new Set(jobs.map((job) => job.category))];
  const locations = [...new Set(jobs.map((job) => job.location))];
  const levels = [...new Set(jobs.map((job) => job.level))];

  const toggleFilterValue = (key, value) => {
    setSearchFilter((prev) => {
      const currentValues = Array.isArray(prev[key]) ? prev[key] : [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      return { ...prev, [key]: newValues };
    });
    setCurrentPage(1); // Reset page when filters change
  };

  const removeFilter = (key, value) => {
    if (key === 'query') {
      setSearchFilter((prev) => ({ ...prev, query: '' }));
    } else if (Array.isArray(searchFilter[key])) {
      setSearchFilter((prev) => ({
        ...prev,
        [key]: prev[key].filter((item) => item !== value),
      }));
    } else {
      setSearchFilter((prev) => ({ ...prev, [key]: '' }));
    }
    setCurrentPage(1); // Reset page when filters change
  };

  const searchQuery = searchFilter.query?.toLowerCase() || '';
  const categoryArray = Array.isArray(searchFilter.categoryArray)
    ? searchFilter.categoryArray
    : [];
  const locationArray = Array.isArray(searchFilter.locationArray)
    ? searchFilter.locationArray
    : [];
  const levelArray = Array.isArray(searchFilter.levelArray) ? searchFilter.levelArray : [];
  const location = searchFilter.locationValue || '';

  const filteredJobs = jobs.filter((job) => {
    const matchQuery =
      !searchQuery ||
      job.title.toLowerCase().includes(searchQuery) ||
      job.category.toLowerCase().includes(searchQuery) ||
      job.level.toLowerCase().includes(searchQuery);

    const matchCategory =
      categoryArray.length === 0 || categoryArray.includes(job.category);

    const matchLocation =
      locationArray.length === 0 || locationArray.includes(job.location);

    const matchLevel = levelArray.length === 0 || levelArray.includes(job.level);

    const matchHeroLocation =
      !location || job.location.toLowerCase().includes(location.toLowerCase());

    return (
      matchQuery &&
      matchCategory &&
      matchLocation &&
      matchLevel &&
      matchHeroLocation
    );
  });

  // Calculate total pages
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  // Slice jobs for current page
  const displayedJobs = filteredJobs.slice(
    (currentPage - 1) * jobsPerPage,
    currentPage * jobsPerPage
  );

  // Handler for page click
  const handlePageClick = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Optional: scroll up on page change
  };

  return (
    <div className="max-w-7xl mx-auto mt-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12">
      {/* Sidebar Filters */}
      <aside
        className="
          bg-white border border-gray-300 rounded-xl shadow-md p-4
          md:p-6
          md:sticky md:top-24 md:self-start md:h-max
          overflow-x-auto whitespace-nowrap
          md:whitespace-normal
          scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-gray-200
        "
      >
        {/* Categories */}
        <h4 className="font-semibold text-lg mb-3 border-b border-gray-300 pb-2 text-gray-800 inline-block md:block">
          Categories
        </h4>
        <div className="flex gap-4 mb-6 md:flex-col md:gap-3">
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2 cursor-pointer select-none text-gray-700 hover:text-indigo-700 transition-colors duration-200"
            >
              <input
                type="checkbox"
                checked={categoryArray.includes(cat)}
                onChange={() => toggleFilterValue('categoryArray', cat)}
                className="accent-indigo-600 w-4 h-4"
              />
              <span className="text-sm font-medium">{cat}</span>
            </label>
          ))}
        </div>

        {/* Locations */}
        <h4 className="font-semibold text-lg mb-3 border-b border-gray-300 pb-2 text-gray-800 inline-block md:block">
          Locations
        </h4>
        <div className="flex gap-4 mb-6 md:flex-col md:gap-3">
          {locations.map((loc) => (
            <label
              key={loc}
              className="flex items-center gap-2 cursor-pointer select-none text-gray-700 hover:text-indigo-700 transition-colors duration-200"
            >
              <input
                type="checkbox"
                checked={locationArray.includes(loc)}
                onChange={() => toggleFilterValue('locationArray', loc)}
                className="accent-indigo-600 w-4 h-4"
              />
              <span className="text-sm font-medium">{loc}</span>
            </label>
          ))}
        </div>

        {/* Levels */}
        <h4 className="font-semibold text-lg mb-3 border-b border-gray-300 pb-2 text-gray-800 inline-block md:block">
          Levels
        </h4>
        <div className="flex gap-4 mb-0 md:flex-col md:gap-3">
          {levels.map((lvl) => (
            <label
              key={lvl}
              className="flex items-center gap-2 cursor-pointer select-none text-gray-700 hover:text-indigo-700 transition-colors duration-200"
            >
              <input
                type="checkbox"
                checked={levelArray.includes(lvl)}
                onChange={() => toggleFilterValue('levelArray', lvl)}
                className="accent-indigo-600 w-4 h-4"
              />
              <span className="text-sm font-medium">{lvl}</span>
            </label>
          ))}
        </div>
      </aside>

      {/* Job Listings */}
      <div>
        <h3 className="text-3xl font-bold mb-8 text-gray-900 border-b border-gray-200 pb-3">
          {isSearched ? 'Search Results' : 'Recent Job Listings'}
        </h3>

        {(searchQuery ||
          categoryArray.length > 0 ||
          locationArray.length > 0 ||
          levelArray.length > 0 ||
          location) && (
          <div className="flex flex-wrap gap-4 mb-8">
            {/* Query tag */}
            {searchQuery && (
              <span className="bg-indigo-100 text-indigo-800 px-5 py-2 rounded-full flex items-center gap-3 text-sm font-semibold shadow-sm select-none">
                {searchQuery}
                <button
                  onClick={() => removeFilter('query')}
                  className="hover:text-indigo-900 transition-colors"
                  aria-label="Remove search query filter"
                >
                  <X size={18} />
                </button>
              </span>
            )}

            {/* Category tags */}
            {categoryArray.map((cat) => (
              <span
                key={cat}
                className="bg-pink-100 text-pink-800 px-5 py-2 rounded-full flex items-center gap-3 text-sm font-semibold shadow-sm select-none"
              >
                {cat}
                <button
                  onClick={() => removeFilter('categoryArray', cat)}
                  className="hover:text-pink-900 transition-colors"
                  aria-label={`Remove category filter: ${cat}`}
                >
                  <X size={18} />
                </button>
              </span>
            ))}

            {/* Location tags */}
            {locationArray.map((loc) => (
              <span
                key={loc}
                className="bg-green-100 text-green-900 px-5 py-2 rounded-full flex items-center gap-3 text-sm font-semibold shadow-sm select-none"
              >
                {loc}
                <button
                  onClick={() => removeFilter('locationArray', loc)}
                  className="hover:text-green-800 transition-colors"
                  aria-label={`Remove location filter: ${loc}`}
                >
                  <X size={18} />
                </button>
              </span>
            ))}

            {/* Level tags */}
            {levelArray.map((lvl) => (
              <span
                key={lvl}
                className="bg-yellow-100 text-yellow-800 px-5 py-2 rounded-full flex items-center gap-3 text-sm font-semibold shadow-sm select-none"
              >
                {lvl}
                <button
                  onClick={() => removeFilter('levelArray', lvl)}
                  className="hover:text-yellow-900 transition-colors"
                  aria-label={`Remove level filter: ${lvl}`}
                >
                  <X size={18} />
                </button>
              </span>
            ))}

            {/* Hero location tag */}
            {location && (
              <span className="bg-blue-100 text-blue-800 px-5 py-2 rounded-full flex items-center gap-3 text-sm font-semibold shadow-sm select-none">
                {location}
                <button
                  onClick={() => removeFilter('locationValue', location)}
                  className="hover:text-blue-900 transition-colors"
                  aria-label={`Remove hero location filter: ${location}`}
                >
                  <X size={18} />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Job Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {displayedJobs.length > 0 ? (
            displayedJobs.map((job) => <JobCard key={job._id} job={job} />)
          ) : (
            <p className="text-gray-500 text-center mt-20 text-lg font-medium">
              No jobs found for your search.
            </p>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            className="mt-10 flex justify-center items-center space-x-2"
            aria-label="Pagination"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageClick(page)}
                className={`px-4 py-2 rounded-md border
                  ${
                    currentPage === page
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-indigo-50'
                  }
                `}
                aria-current={currentPage === page ? 'page' : undefined}
              >
                {page}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
};

export default JobListing;

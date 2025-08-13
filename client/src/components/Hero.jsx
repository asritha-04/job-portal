import React, { useEffect, useRef } from 'react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const Hero = () => {
  const { searchFilter, setSearchFilter, setIsSearched } = useAppContext();
  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const searchFunction = () => {
    setSearchFilter((prev) => ({
      ...prev,
      query: titleRef.current.value.trim(),
      locationValue: locationRef.current.value.trim(),
    }));
    setIsSearched(true);
  };

  useEffect(() => {
    console.log('Query:', searchFilter.query);
    console.log('Location:', searchFilter.locationValue);
  }, [searchFilter]);

  return (
    <>
      <div className="mx-auto max-w-6xl bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700 pt-28 pb-20 px-6 text-white rounded-3xl shadow-2xl flex flex-col items-center justify-center">
        <div className="relative z-10 w-full max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow">
            Over 10,000 Jobs to Apply
          </h2>
          <p className="text-lg md:text-xl mb-10 font-light opacity-90">
            Your next big career move starts here — explore the opportunities.
          </p>

          <div className="bg-white rounded-full overflow-hidden flex w-full shadow-lg max-w-2xl mx-auto border border-gray-200">
            <div className="flex flex-1 items-center gap-4 px-5 py-3">
              <div className="flex items-center w-1/2">
                <img src={assets.search_icon} alt="search" className="w-5 h-5 opacity-60 mr-2" />
                <input
                  type="text"
                  placeholder="Search by title or category"
                  className="w-full text-black outline-none bg-transparent placeholder-gray-500"
                  ref={titleRef}
                />
              </div>

              <div className="flex items-center w-1/2">
                <img src={assets.location_icon} alt="location" className="w-5 h-5 opacity-60 mr-2" />
                <input
                  type="text"
                  placeholder="Enter location"
                  className="w-full text-black outline-none bg-transparent placeholder-gray-500"
                  ref={locationRef}
                />
              </div>
            </div>

            <button
              onClick={searchFunction}
              className="bg-blue-600 hover:bg-blue-700 transition-all px-8 py-3 text-white font-medium rounded-none"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;

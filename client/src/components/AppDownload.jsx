import React from 'react'
import { assets } from '../assets/assets'

const AppDownload = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-gradient-to-br from-indigo-50 to-white py-16 px-6 rounded-lg shadow-lg max-w-6xl mx-auto flex flex-col md:flex-row items-center text-left gap-12">
        {/* Left side: Text and buttons */}
        <div className="flex flex-col max-w-md">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-10 text-gray-900 uppercase tracking-tight leading-snug drop-shadow-sm">
            Download Mobile App <br /> for Better Experience
          </h1>

          <div className="flex flex-row gap-8">
            <a
              href=""
              className="block hover:scale-110 transform transition-transform duration-300 rounded-lg shadow-md"
              aria-label="Download on Play Store"
            >
              <img
                src={assets.play_store}
                alt="Play Store"
                className="h-12 md:h-14 object-contain rounded-lg"
              />
            </a>

            <a
              href=""
              className="block hover:scale-110 transform transition-transform duration-300 rounded-lg shadow-md"
              aria-label="Download on App Store"
            >
              <img
                src={assets.app_store}
                alt="App Store"
                className="h-12 md:h-14 object-contain rounded-lg"
              />
            </a>
          </div>
        </div>

        {/* Right side: Main image */}
        <a
          href=""
          className="block hover:scale-110 transform transition-transform duration-300 rounded-lg shadow-lg"
          aria-label="Mobile app main image"
        >
          <img
            src={assets.app_main_img}
            alt="App Main"
            className="h-56 md:h-64 object-contain rounded-xl"
          />
        </a>
      </div>
    </div>
  )
}

export default AppDownload

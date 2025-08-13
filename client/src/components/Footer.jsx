import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 min-h-[50px] py-10 px-6 flex flex-col justify-between">
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo and Copyright */}
        <div className="flex items-center space-x-4">
          <img
            src={assets.logo}
            alt="GreatStack Logo"
            className="h-12 w-auto"
          />
          <p className="text-sm md:text-base font-light select-none leading-relaxed">
            &copy; {new Date().getFullYear()} <span className="text-white font-medium">greatstack.dev</span> <br className="block md:hidden" />
            All rights reserved.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-6">
          {[
            { href: "#", label: "Facebook", icon: assets.facebook_icon },
            { href: "#", label: "Twitter", icon: assets.twitter_icon },
            { href: "#", label: "Instagram", icon: assets.instagram_icon },
          ].map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="group transition-transform transform hover:scale-110"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={icon}
                alt={`${label} icon`}
                className="h-7 w-7 grayscale group-hover:grayscale-0 transition duration-300"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 mt-10" />

      {/* Footer Bottom Text */}
      <div className="max-w-6xl mx-auto mt-4 text-center text-xs text-gray-500 select-none">
        Made with <span className="text-red-500">♥</span> by <span className="text-white font-semibold">greatstack.dev</span> team.
      </div>
    </footer>
  )
}

export default Footer

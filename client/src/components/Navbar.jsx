import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from '@clerk/clerk-react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react' // Using lucide-react icons for hamburger
import { useAppContext } from '../context/AppContext'

const Navbar = () => {
  const { user } = useUser()
  const navigate=useNavigate();
  const [menuOpen, setMenuOpen] = useState(false)

  const {setShowRecruiterLogin} =useAppContext();

  const toggleMenu = () => setMenuOpen((prev) => !prev)

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-5">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link to="/">
            <img src={assets.logo}  alt="logo" className="h-8 md:h-10 w-auto" />
            </Link>
          </div>

          {/* Hamburger Menu Button (Mobile only) */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-md"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Menu Items */}
          <div
            className={`flex-col md:flex-row md:flex md:items-center w-full md:w-auto
              ${menuOpen ? 'flex' : 'hidden'}
              md:space-x-6
              mt-4 md:mt-0
            `}
          >
            {user ? (
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 text-center md:text-left">
                <Link
                  to="/applications"
                  className="text-blue-600 font-medium hover:underline"
                  onClick={() => setMenuOpen(false)}
                >
                  Applied Jobs
                </Link>
                <span className="hidden md:inline-block text-gray-700">|</span>
                <p className="text-gray-800">
                  Hi, {user.firstName + ' ' + user.lastName}
                </p>
                <UserButton afterSignOutUrl="/" />
              </div>
            ) : (
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 w-full md:w-auto">
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition w-full md:w-auto"
                  onClick={() => setShowRecruiterLogin(true)}
                >
                  Recruiter Login
                </button>

                <SignedOut>
                  <SignInButton mode="modal">
                    <button
                      className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition w-full md:w-auto"
                      onClick={() => setMenuOpen(false)}
                    >
                      Login
                    </button>
                  </SignInButton>
                </SignedOut>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

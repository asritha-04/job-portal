import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const RecruiterLogin = () => {
  const { setShowRecruiterLogin } = useAppContext();

  const [isSignup, setIsSignup] = useState(false);
  const [step, setStep] = useState(1); // Step 1 = form, Step 2 = file upload

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resume, setResume] = useState(null);

  const [isTextDataSubmitted, setIsTextDataSubmitted] = useState(false);

  // Disable scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => (document.body.style.overflow = 'auto');
  }, []);

  const handleForgotPassword = () => {
    alert('Redirect to forgot password page or open reset modal.');
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!email || !password || !name) {
      alert('Please fill all required fields.');
      return;
    }
    setIsTextDataSubmitted(true);
    setStep(2);
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (!resume) {
      alert('Please upload your company logo.');
      return;
    }

    console.log({ name, email, password, resume, action: 'Signup' });
    // setShowRecruiterLogin(false); // Uncomment after adding backend
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter email and password.');
      return;
    }

    console.log({ email, password, action: 'Login' });
    // setShowRecruiterLogin(false); // Uncomment after adding backend
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-96 border border-gray-200 relative">
        {/* Close Icon */}
        <button
          onClick={() => setShowRecruiterLogin(false)}
          className="absolute top-3 right-3 text-gray-700 hover:text-red-600 text-xl font-bold"
        >
          ✕
        </button>

        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          {isSignup ? 'Recruiter Sign Up' : 'Recruiter Login'}
        </h2>

        <form
          onSubmit={
            isSignup
              ? step === 1
                ? handleNext
                : handleCreateAccount
              : handleLogin
          }
        >
          {isSignup && step === 1 && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </>
          )}

          {isSignup && step === 2 && isTextDataSubmitted && (
            <div className="w-full mb-4 flex flex-col items-center justify-center">
              <label
                htmlFor="resume-upload"
                className="cursor-pointer flex flex-col items-center justify-center p-6 border border-dashed border-gray-400 rounded-lg hover:bg-gray-100 transition text-gray-600"
              >
                <img
                  src={assets.profile_upload_icon}
                  alt="Upload"
                  className="w-10 h-10 mb-2"
                />
                <span className="text-sm font-medium">
                  {resume ? resume.name : 'Upload company logo'}
                </span>
              </label>
              <input
                id="resume-upload"
                type="file"
                accept=".png,.jpg,.jpeg"
                onChange={(e) => setResume(e.target.files[0])}
                className="hidden"
              />
            </div>
          )}

          {!isSignup && (
            <>
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 mb-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <p
                onClick={handleForgotPassword}
                className="text-sm text-blue-600 cursor-pointer hover:underline mb-4 text-right"
              >
                Forgot Password?
              </p>
            </>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            {isSignup ? (step === 1 ? 'Next' : 'Create Account') : 'Login'}
          </button>
        </form>

        {/* Toggle between Signup/Login */}
        <p className="mt-4 text-sm text-center text-gray-600">
          {isSignup ? 'Already have an account?' : 'Don’t have an account?'}{' '}
          <span
            onClick={() => {
              setIsSignup((prev) => !prev);
              setStep(1);
              setIsTextDataSubmitted(false);
              setResume(null);
            }}
            className="text-blue-600 cursor-pointer font-medium hover:underline"
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default RecruiterLogin;

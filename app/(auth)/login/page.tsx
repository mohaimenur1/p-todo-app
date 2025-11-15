import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Section (Image / Illustration) */}
      <div className="hidden lg:flex w-1/2 bg-[#EAF0FF] items-center justify-center p-10">
        <img
          src="/img/login/login.svg"
          alt="Login Illustration"
          className="max-w-[663px]"
        />
      </div>

      {/* Right Section (Form) */}
      <div className="flex flex-col justify-center w-full lg:w-1/2 px-8 sm:px-16">
        <div className="max-w-md w-full mx-auto space-y-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center">
            Log in to your account
          </h2>
          <p className="text-center text-gray-500 -mt-3">
            Start managing your tasks efficiently
          </p>

          {/* Form */}
          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center text-gray-600 text-sm">
                <input type="checkbox" className="mr-2" />
                Remember me
              </label>

              <a href="#" className="text-blue-600 text-sm font-medium">
                Forgot your password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#5272FF] text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Log In
            </button>

            {/* Register Link */}
            <p className="text-center text-gray-600 text-sm mt-4">
              Don’t have an account?
              <a href="#" className="text-blue-600 font-medium ml-1">
                Register now
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

"use client";

const LoginForm = () => {
  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login submitted!");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-6 sm:p-10 max-w-md w-full">
        {/* Logo Section */}
        <div className="flex items-center justify-center mb-6">
          <div className="flex items-center gap-x-2">
            <div className="text-green-700 text-3xl scale-x-[-1]">
              &#127807;
            </div>
            <p className="font-bold text-2xl sm:text-3xl">Plant Palace</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 font-medium mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-gray-700 font-medium mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 text-white font-medium py-2 rounded-md hover:bg-green-800 transition-colors"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-4 text-gray-500">
          <p>
            Don’t have an account?{" "}
            <a href="/signup" className="text-green-700 hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

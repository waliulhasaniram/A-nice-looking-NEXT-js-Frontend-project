"use client";
import { useLoginHandler } from "@/hooks/auth/useLoginHandler";

const Login = () => {
  const { loginData, handleInputChange, handleSubmit } = useLoginHandler();

  return (
    <div className="flex justify-center items-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <div className="mt-50 space-y-6 bg-gray-200 p-6 rounded-lg shadow-md">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={loginData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 invalid:ring-2 transition-all duration-200"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={loginData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;

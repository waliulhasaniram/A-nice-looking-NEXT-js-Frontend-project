"use client";
import { useRegisterHandler } from "@/hooks/auth/useRegisterHandler";

const Register = () => {
  const { registerData, handleInputChange, handleSubmit } =
    useRegisterHandler();

  return (
    <div className="flex justify-center items-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <div className="mt-50 space-y-6 bg-gray-200 p-6 rounded-lg shadow-md">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              placeholder="Username"
              name="username"
              value={registerData.username}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-black"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700">
              {" "}
              Email{" "}
            </label>
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={registerData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 invalid:ring-2 transition-all duration-200"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700">
              {" "}
              Password{" "}
            </label>
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={registerData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;

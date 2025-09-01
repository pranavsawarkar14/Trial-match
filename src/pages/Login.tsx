import { useState } from "react";
import { Link, useLocation } from "wouter";

export default function Login() {
  const [, setLocation] = useLocation();
  const [userType, setUserType] = useState<"patient" | "organization">("patient");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically validate credentials with your backend
    // For now, we'll simulate a successful login
    
    if (userType === "patient") {
      alert("Login successful! Welcome to your patient dashboard.");
      setLocation("/dashboard");
    } else {
      alert("Organization login successful! Welcome to your organization portal.");
      setLocation("/org-dashboard");
    }
  };
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-600">Sign in to your ClinicalConnect account</p>
          </div>

          {/* User Type Selection */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex bg-gray-100 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setUserType("patient")}
                className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 ${
                  userType === "patient"
                    ? "bg-blue-500 text-white shadow-sm"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => setUserType("organization")}
                className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 ${
                  userType === "organization"
                    ? "bg-blue-500 text-white shadow-sm"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Organization
              </button>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm text-gray-700">Remember me</span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-800">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-medium"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link href="/register" className="text-blue-600 hover:text-blue-800 font-medium">
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    address: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!values.username || values.username.trim().length < 5)
      return "Username must be at least 5 characters";
    if (!values.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email))
      return "Enter a valid email";
    if (!values.password || values.password.length < 5)
      return "Password must be at least 5 characters";
    if (!values.address || values.address.trim().length === 0)
      return "Address is required";
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const clientError = validate();
    if (clientError) return setError(clientError);

    try {
      setLoading(true);
      const res = await fetch("http://localhost:4000/api/v1/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || "Signup failed");

      // Navigate to Sign In on success
      navigate("/signin", { replace: true });
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <div className="w-full max-w-5xl bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Side - Welcome Section */}
        <aside className="hidden md:flex flex-col justify-center items-center bg-gradient-to-b from-blue-700 to-indigo-600 p-10 text-center animate-fadeInLeft">
          <img
            src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
            alt="Bookstore"
            className="w-24 h-24 mb-4 rounded-full border-4 border-white/30"
          />
          <h2 className="text-3xl font-bold text-white mb-2">Welcome to BookStore</h2>
          <p className="text-white/90 text-sm">
            Create your account to save favorites, manage orders, and enjoy a personalized experience.
          </p>
        </aside>

        {/* Right Side - Form */}
        <main className="p-10 flex flex-col justify-center animate-fadeInRight">
          <h2 className="text-3xl font-semibold text-white text-center mb-6">Create Account</h2>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 rounded-md bg-red-600/20 text-red-300 text-sm text-center font-medium animate-pulse">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-white/80 text-sm mb-1">Username</label>
                <input
                  name="username"
                  value={values.username}
                  onChange={handleChange}
                  placeholder="Your display name"
                  className="w-full p-3 bg-gray-900 text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full p-3 bg-gray-900 text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                className="w-full p-3 bg-gray-900 text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-1">Address</label>
              <input
                name="address"
                value={values.address}
                onChange={handleChange}
                placeholder="Street, City, Country"
                className="w-full p-3 bg-gray-900 text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3 rounded-lg font-semibold uppercase tracking-wide transition-all duration-300"
            >
              {loading && (
                <svg className="w-5 h-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.2" strokeWidth="4"></circle>
                  <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round"></path>
                </svg>
              )}
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <p className="text-center text-white/70 mt-6 text-sm">
            Already have an account?{' '}
            <Link to="/signin" className="text-blue-400 hover:underline font-medium">
              Sign In
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
};

export default SignUp;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../store/auth";

const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!values.email || !/^\S+@\S+\.\S+$/.test(values.email))
      return "Enter a valid email";
    if (!values.password || values.password.length < 4)
      return "Enter your password (min 4 characters)";
    return null;
  };

 const onSubmit = async (e) => {
  e.preventDefault();
  setError("");
  const clientErr = validate();
  if (clientErr) return setError(clientErr);

  try {
    setLoading(true);
    const res = await fetch("http://localhost:4000/api/v1/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Signin failed");

    // Correct extraction
    const { token, user } = data;
    localStorage.setItem("token", token);
    localStorage.setItem("id", user.id);
    localStorage.setItem("role", user.role);

    dispatch(authActions.login());
    dispatch(authActions.changeRole(user.role));

    navigate("/profile", { replace: true });
  } catch (err) {
    setError(err.message || "Unable to sign in");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Section */}
        <aside className="hidden md:flex flex-col justify-center items-center bg-gradient-to-b from-indigo-700 to-blue-600 p-10 text-center animate-fadeInLeft">
          <img
            src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
            alt="Bookstore"
            className="w-24 h-24 mb-4 rounded-full border-4 border-white/30"
          />
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-white/90 text-sm">
            Sign in to access your orders, favorites, and enjoy a personalized experience.
          </p>
        </aside>

        {/* Right Section - Form */}
        <main className="p-10 flex flex-col justify-center animate-fadeInRight">
          <h2 className="text-3xl font-semibold text-white text-center mb-6">Sign In</h2>

          {error && (
            <div className="mb-4 p-3 rounded-md bg-red-600/20 text-red-300 text-center font-medium animate-pulse">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-white/80 text-sm mb-1">Email</label>
              <input
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full p-3 bg-gray-900 text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-1">Password</label>
              <input
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                placeholder="Your password"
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
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-white/70 mt-6 text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-400 hover:underline font-medium">
              Sign Up
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
};

export default SignIn;

import { useState } from "react";
import axios from "axios";
import { FaGoogle, FaFacebookF } from "react-icons/fa";

const API_URL = "http://localhost:8000/api/auth";

export default function AuthPage() {
  // LOGIN STATE
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // REGISTER STATE
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // ---------------- LOGIN ----------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/login`, loginData);

      // store token & user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // 🔥 RESET LOGIN FORM
      setLoginData({ email: "", password: "" });

      alert("Login successful ✅");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- REGISTER ----------------
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API_URL}/register`, registerData);

      // 🔥 RESET REGISTER FORM
      setRegisterData({ name: "", email: "", password: "" });

      alert("Registration successful 🎉");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-10">
        {/* ================= LOGIN ================= */}
        <div className="bg-gray-50 rounded p-10 shadow-sm">
          <h2 className="text-3xl font-bold mb-8">Login</h2>

          {/* Social Login */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <button className="flex items-center gap-3 border border-zinc-200 rounded-md px-4 py-3 justify-center hover:bg-gray-50">
              <FaGoogle className="text-red-500" />
              Sign In With Google
            </button>

            <button className="flex items-center gap-3 border border-zinc-200 rounded-md px-4 py-3 justify-center hover:bg-gray-50">
              <FaFacebookF className="text-blue-600" />
              Sign In With Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-gray-500 text-sm">Or Sign In With</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-white px-4 py-4 rounded-md outline-none"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white px-4 py-4 rounded-md outline-none"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              required
            />

            <button
              disabled={loading}
              className="w-full bg-red-600 text-white py-4 rounded-md font-semibold hover:bg-red-700 transition"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="text-sm mt-6">
            New to torado?
            <span className="text-blue-500 cursor-pointer ml-1">
              Create an account
            </span>
          </p>
        </div>

        {/* ================= REGISTER ================= */}
        <div className="bg-gray-50 rounded p-10 shadow-sm">
          <h2 className="text-3xl font-bold mb-8">Register</h2>

          {/* Social Register */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <button className="flex items-center gap-3 border border-zinc-200 rounded-md px-4 py-3 justify-center hover:bg-gray-50">
              <FaGoogle className="text-red-500" />
              Sign Up With Google
            </button>

            <button className="flex items-center gap-3 border border-zinc-200 rounded-md px-4 py-3 justify-center hover:bg-gray-50">
              <FaFacebookF className="text-blue-600" />
              Sign Up With Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-gray-500 text-sm">Or Sign Up With</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Register Form */}
          <form className="space-y-6" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-white px-4 py-4 rounded-md outline-none"
              value={registerData.name}
              onChange={(e) =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white px-4 py-4 rounded-md outline-none"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white px-4 py-4 rounded-md outline-none"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  password: e.target.value,
                })
              }
              required
            />

            <button
              disabled={loading}
              className="w-full bg-red-600 text-white py-4 rounded-md font-semibold hover:bg-red-700 transition"
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>

          <p className="text-sm mt-6">
            Already have an Account?
            <span className="text-blue-500 cursor-pointer ml-1">
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

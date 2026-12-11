
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  User,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      return setError("Please enter your name.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setError("Please enter a valid email.");
    }

    if (form.password.length < 6) {
      return setError("Password must contain at least 6 characters.");
    }

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    const result = register(
      form.name,
      form.email,
      form.password
    );

    if (!result.success) {
      return setError(result.message);
    }

    navigate("/login", {
      state: { message: result.message },
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F2EC] px-4 py-10">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden flex-col justify-between bg-[#102F32] p-12 text-white md:flex">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#C17B50] p-3">
              <GraduationCap size={28} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Student Management
              </h2>
              <p className="text-xs text-gray-300">
                ATTENDANCE PORTAL
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#E4B58D]">
              Get Started
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              Manage your students.
              <br />
              Simplify your work.
            </h1>

            <p className="mt-5 leading-7 text-gray-300">
              Create your account and manage student records,
              attendance, and academic activities in one place.
            </p>
          </div>

          <p className="text-sm text-gray-400">
            © 2026 Student Management System
          </p>

        </div>

        {/* Registration Form */}
        <div className="p-7 sm:p-12">

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#C17B50]">
              Create Account
            </p>

            <h1 className="text-3xl font-bold text-[#203638]">
              Register
            </h1>

            <p className="mt-2 text-sm text-[#899493]">
              Create an account to access your dashboard.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#203638]">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
                />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#E7E4DC] py-3 pl-11 pr-4 outline-none focus:border-[#2D7772]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#203638]">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[#E7E4DC] py-3 pl-11 pr-4 outline-none focus:border-[#2D7772]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#203638]">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full rounded-xl border border-[#E7E4DC] py-3 pl-11 pr-12 outline-none focus:border-[#2D7772]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899493]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#203638]">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
                />

                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full rounded-xl border border-[#E7E4DC] py-3 pl-11 pr-4 outline-none focus:border-[#2D7772]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#102F32] py-3.5 font-semibold text-white transition hover:bg-[#2D7772]"
            >
              Create Account
              <ArrowRight size={18} />
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-[#899493]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#2D7772] hover:underline"
            >
              Login
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}

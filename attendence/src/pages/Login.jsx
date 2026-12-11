
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const message = location.state?.message;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      return setError("Please enter email and password.");
    }

    const result = login(email, password);

    if (!result.success) {
      return setError(result.message);
    }

    navigate("/", { replace: true });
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
              Welcome Back
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              Your classroom.
              <br />
              Your control.
            </h1>

            <p className="mt-5 leading-7 text-gray-300">
              Sign in to manage students, monitor attendance,
              and stay organized.
            </p>
          </div>

          <p className="text-sm text-gray-400">
            © 2026 Student Management System
          </p>

        </div>

        {/* Login Form */}
        <div className="flex flex-col justify-center p-7 sm:p-12">

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#C17B50]">
              Account Access
            </p>

            <h1 className="text-3xl font-bold text-[#203638]">
              Welcome Back
            </h1>

            <p className="mt-2 text-sm text-[#899493]">
              Enter your account details to continue.
            </p>
          </div>

          {message && (
            <div className="mb-5 rounded-xl bg-green-50 p-3 text-sm text-green-700">
              {message}
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#102F32] py-3.5 font-semibold text-white transition hover:bg-[#2D7772]"
            >
              Login
              <ArrowRight size={18} />
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-[#899493]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-[#2D7772] hover:underline"
            >
              Register
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}

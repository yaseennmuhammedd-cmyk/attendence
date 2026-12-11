
import { useNavigate } from "react-router-dom";
import {
  Bell,
  LogOut,
  UserCircle,
} from "lucide-react";

import { useStudents } from "../context/StudentContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { settings, students, attendance } = useStudents();
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E7E4DC] bg-white px-5 sm:px-8">

      <div>
        <h2 className="text-lg font-bold text-[#203638]">
          {settings.instituteName || "Student Management"}
        </h2>

        <p className="text-xs text-[#899493]">
          Student Management Dashboard
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">

        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-[#203638]">
            {user?.name || "Administrator"}
          </p>

          <p className="text-xs text-[#899493]">
            {students.length} Students
          </p>
        </div>

        <div className="relative rounded-full bg-[#E7EFEB] p-2.5 text-[#2D7772]">
          <Bell size={19} />

          {attendance.length > 0 && (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C17B50]" />
          )}
        </div>

        <div className="hidden items-center gap-2 rounded-xl bg-[#F4F2EC] px-3 py-2 sm:flex">
          <UserCircle size={20} className="text-[#2D7772]" />

          <span className="text-sm font-semibold text-[#203638]">
            Admin
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-[#FBEAEA] px-3 py-2.5 text-sm font-semibold text-[#D45E61] transition hover:bg-[#D45E61] hover:text-white"
        >
          <LogOut size={17} />
          <span className="hidden sm:inline">Logout</span>
        </button>

      </div>

    </header>
  );
}

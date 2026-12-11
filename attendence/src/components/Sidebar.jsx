import {
  GraduationCap,
  LayoutDashboard,
  Users,
  ClipboardCheck,
  History,
  Settings,
  BookOpen,
  ChevronRight,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Students",
    path: "/students",
    icon: Users,
  },
  {
    name: "Attendance",
    path: "/attendance",
    icon: ClipboardCheck,
  },
  {
    name: "Attendance History",
    path: "/history",
    icon: History,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-[#102F32] px-5 py-6 text-white">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C17B50] text-white shadow-lg">
          <GraduationCap size={27} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">
            Student Management
          </h1>
          <p className="mt-1 text-[10px] font-semibold tracking-[2px] text-[#B8C8C5]">
            ATTENDANCE PORTAL
          </p>
        </div>
      </div>

      {/* Menu Heading */}
      <div className="mb-4 px-3">
        <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#819895]">
          Main Menu
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-4 py-3.5 transition-all duration-200 ${
                  isActive
                    ? "bg-[#C17B50] text-white shadow-lg shadow-black/10"
                    : "text-[#B8C8C5] hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon size={19} />
                    <span className="text-sm font-semibold">
                      {item.name}
                    </span>
                  </div>

                  {isActive && <ChevronRight size={17} />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Information Card */}
      <div className="mb-5 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D7772] text-[#E4B58D]">
          <BookOpen size={20} />
        </div>

        <h3 className="mb-1 text-sm font-bold text-white">
          Academic Excellence
        </h3>

        <p className="text-xs leading-5 text-[#A9BCB8]">
          Manage student records and attendance in one place.
        </p>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 pt-4 text-center">
        <p className="text-[9px] font-semibold tracking-[2px] text-[#819895]">
          STUDENT MANAGEMENT SYSTEM
        </p>
        <p className="mt-1 text-[10px] text-[#819895]">
          © 2026 All rights reserved
        </p>
      </div>
    </aside>
  );
}
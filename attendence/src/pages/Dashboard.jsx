import {
  Users,
  UserCheck,
  UserX,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  ClipboardCheck,
  UserPlus,
  History,
  CalendarDays,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useStudents } from "../context/StudentContext";

export default function Dashboard() {
  const {
    students,
    presentStudents,
    absentStudents,
    attendancePercentage,
  } = useStudents();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      subtitle: "Registered students",
      icon: Users,
      color: "#2D7772",
      bg: "#E8F3F1",
    },
    {
      title: "Present Today",
      value: presentStudents,
      subtitle: "Students present",
      icon: UserCheck,
      color: "#39856A",
      bg: "#EAF5EF",
    },
    {
      title: "Absent Today",
      value: absentStudents,
      subtitle: "Students absent",
      icon: UserX,
      color: "#D45E61",
      bg: "#FCEEEE",
    },
    {
      title: "Attendance Rate",
      value: `${attendancePercentage}%`,
      subtitle: "Today's attendance",
      icon: TrendingUp,
      color: "#C17B50",
      bg: "#F8EDE5",
    },
  ];

  const actions = [
    {
      title: "Add New Student",
      description: "Register a new student and manage their personal details.",
      icon: UserPlus,
      link: "/add-student",
      color: "#2D7772",
      bg: "#E8F3F1",
      label: "Add student",
    },
    {
      title: "Mark Attendance",
      description: "Record and update today's student attendance quickly.",
      icon: ClipboardCheck,
      link: "/attendance",
      color: "#C17B50",
      bg: "#F8EDE5",
      label: "Take attendance",
    },
    {
      title: "Attendance History",
      description: "Review previous attendance records and student reports.",
      icon: History,
      link: "/history",
      color: "#6476A5",
      bg: "#EEF0F8",
      label: "View history",
    },
  ];

  const recentStudents = [...students]
    .sort(
      (a, b) =>
        new Date(b.joiningDate || 0) -
        new Date(a.joiningDate || 0)
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <p className="mb-1.5 text-xs font-bold tracking-[0.15em] text-[#C17B50]">
            OVERVIEW
          </p>

          <h1 className="text-3xl font-bold text-[#203638]">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-[#899493]">
            Monitor student records and daily attendance at a glance.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#E9E5DC] bg-white px-4 py-3 shadow-sm">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8EDE5] text-[#C17B50]">
            <CalendarDays size={19} />
          </div>

          <div>
            <p className="text-xs text-[#899493]">
              Today's Date
            </p>

            <p className="text-sm font-bold text-[#203638]">
              {today}
            </p>
          </div>

        </div>
      </section>

      {/* WELCOME BANNER */}
      <section className="relative overflow-hidden rounded-2xl bg-[#102F32] px-6 py-7 shadow-sm md:px-8">

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />

        <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-[#C17B50]/10 blur-2xl" />

        <div className="relative z-10 max-w-2xl">

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C17B50]/50 bg-white/10 px-3 py-1 text-[10px] font-medium tracking-wide text-[#E4B58D]">
            <Sparkles size={13} />
            STUDENT MANAGEMENT PORTAL
          </div>

          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Welcome Back, Administrator!
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
            Manage your students, track daily attendance, and keep your
            academic records organized in one place.
          </p>

          <Link
            to="/attendance"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#C17B50] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#A96842]"
          >
            Mark Attendance
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </section>

      {/* STATISTICS */}
      <section>

        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#203638]">
            Today's Overview
          </h2>

          <p className="mt-1 text-xs text-[#899493]">
            A quick summary of your student attendance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-[#E9E5DC] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >

                <div className="flex items-center justify-between">

                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: item.bg,
                      color: item.color,
                    }}
                  >
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#203638]"
                  />

                </div>

                <p className="mt-4 text-xs font-medium text-[#899493]">
                  {item.title}
                </p>

                <h3 className="mt-1 text-2xl font-bold text-[#203638]">
                  {item.value}
                </h3>

                <p className="mt-1 text-[11px] text-[#899493]">
                  {item.subtitle}
                </p>

              </div>
            );
          })}

        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section>

        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#203638]">
            Quick Actions
          </h2>

          <p className="mt-1 text-xs text-[#899493]">
            Quickly access the most frequently used features.
          </p>
        </div>

        {/* Three cards in one row on desktop */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

          {actions.map((action, index) => {
            const Icon = action.icon;

            return (
              <Link
                to={action.link}
                key={index}
                className="group flex min-h-[165px] flex-col justify-between rounded-2xl border border-[#E9E5DC] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C17B50]/40 hover:shadow-md"
              >

                <div>

                  <div className="flex items-center justify-between">

                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: action.bg,
                        color: action.color,
                      }}
                    >
                      <Icon size={21} />
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-[#203638] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#203638]">
                    {action.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-5 text-[#899493]">
                    {action.description}
                  </p>

                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#C17B50]">
                  {action.label}

                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                  />
                </div>

              </Link>
            );
          })}

        </div>
      </section>

      {/* RECENTLY ADDED STUDENTS */}
      <section className="overflow-hidden rounded-2xl border border-[#E9E5DC] bg-white shadow-sm">

        {/* Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-[#E9E5DC] px-5 py-4 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-base font-bold text-[#203638]">
              Recently Added Students
            </h2>

            <p className="mt-1 text-xs text-[#899493]">
              Latest student registrations.
            </p>
          </div>

          <Link
            to="/students"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#C17B50] transition hover:text-[#A96842]"
          >
            View All Students
            <ArrowUpRight size={16} />
          </Link>

        </div>

        {/* Empty State */}
        {recentStudents.length === 0 ? (

          <div className="flex min-h-[200px] flex-col items-center justify-center px-5 py-8 text-center">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F3F1] text-[#2D7772]">
              <Users size={23} strokeWidth={1.8} />
            </div>

            <h3 className="mt-3 text-sm font-bold text-[#203638]">
              No Students Added Yet
            </h3>

            <p className="mt-1.5 max-w-sm text-xs leading-5 text-[#899493]">
              Your recently registered students will appear here.
              Start by adding your first student.
            </p>

            <Link
              to="/add-student"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#102F32] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#20494B]"
            >
              Add Student
              <ArrowUpRight size={15} />
            </Link>

          </div>

        ) : (

          /* Students Table */
          <div className="overflow-x-auto">

            <table className="w-full min-w-[600px] text-left">

              <thead>
                <tr className="bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#899493]">
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Student ID</th>
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Joining Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EDE7]">

                {recentStudents.map((student) => (

                  <tr
                    key={student.id}
                    className="transition hover:bg-[#FAF9F6]"
                  >

                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F3F1] text-sm font-bold text-[#2D7772]">
                          {student.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>

                        <div>
                          <p className="text-xs font-bold text-[#203638]">
                            {student.name}
                          </p>

                          <p className="text-[11px] text-[#899493]">
                            {student.email}
                          </p>
                        </div>

                      </div>
                    </td>

                    <td className="px-5 py-3 text-xs font-medium text-[#526565]">
                      {student.studentId}
                    </td>

                    <td className="px-5 py-3">
                      <span className="rounded-lg bg-[#F4F2EC] px-3 py-1.5 text-[11px] font-semibold text-[#526565]">
                        {student.course}
                      </span>
                    </td>

                    <td className="px-5 py-3 text-xs text-[#899493]">
                      {student.joiningDate
                        ? new Date(
                            student.joiningDate + "T00:00:00"
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "—"}
                    </td>

                  </tr>

                ))}

              </tbody>
            </table>

          </div>
        )}

        {/* Footer */}
        {recentStudents.length > 0 && (

          <div className="flex items-center justify-between border-t border-[#E9E5DC] px-5 py-3">

            <p className="text-[11px] text-[#899493]">
              Showing {recentStudents.length} of {students.length} students
            </p>

            <Link
              to="/students"
              className="text-[11px] font-bold text-[#C17B50] hover:underline"
            >
              Manage Students
            </Link>

          </div>

        )}

      </section>

      {/* FOOTER */}
      <div className="flex flex-col items-center justify-between gap-2 border-t border-[#E9E5DC] pt-4 text-[10px] text-[#899493] sm:flex-row">

        <p>Student Management System</p>

        <p>Academic Management Dashboard</p>

      </div>

    </div>
  );
}
import { useMemo, useState } from "react";
import {
  CalendarDays,
  Users,
  UserCheck,
  UserX,
  Check,
  X,
  Search,
  ClipboardCheck,
  CheckCheck,
} from "lucide-react";

import { useStudents } from "../context/StudentContext";

const getTodayDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function Attendance() {
  const {
    students,
    attendance,
    markAttendance,
    markAllAttendance,
  } = useStudents();

  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [search, setSearch] = useState("");

  // Find attendance for a student
  const getStudentAttendance = (studentId) => {
    return attendance.find(
      (record) =>
        String(record.studentId) === String(studentId) &&
        record.date === selectedDate
    );
  };

  // Filter students
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchValue = search.toLowerCase();

      return (
        student.name?.toLowerCase().includes(searchValue) ||
        student.studentId?.toLowerCase().includes(searchValue) ||
        student.email?.toLowerCase().includes(searchValue)
      );
    });
  }, [students, search]);

  // Today's attendance counts
  const presentCount = students.filter(
    (student) =>
      getStudentAttendance(student.id)?.status === "Present"
  ).length;

  const absentCount = students.filter(
    (student) =>
      getStudentAttendance(student.id)?.status === "Absent"
  ).length;

  const notMarkedCount =
    students.length - presentCount - absentCount;

  // Mark individual student
  const handleAttendance = (studentId, status) => {
    markAttendance(studentId, selectedDate, status);
  };

  // Mark all students present
  const handleMarkAllPresent = () => {
    if (students.length === 0) {
      alert("No students available.");
      return;
    }

    markAllAttendance(selectedDate, "Present");
  };

  // Mark all students absent
  const handleMarkAllAbsent = () => {
    if (students.length === 0) {
      alert("No students available.");
      return;
    }

    markAllAttendance(selectedDate, "Absent");
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#C17B50]">
            Daily Records
          </p>

          <h1 className="text-3xl font-bold text-[#203638]">
            Attendance Management
          </h1>

          <p className="mt-2 text-sm text-[#899493]">
            Manage and update student attendance.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#E7E4DC] bg-white px-4 py-3">
          <CalendarDays size={19} className="text-[#C17B50]" />

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent text-sm font-semibold text-[#203638]"
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Students"
          value={students.length}
          icon={<Users size={22} />}
          color="blue"
        />

        <StatCard
          title="Present"
          value={presentCount}
          icon={<UserCheck size={22} />}
          color="green"
        />

        <StatCard
          title="Absent"
          value={absentCount}
          icon={<UserX size={22} />}
          color="red"
        />

        <StatCard
          title="Not Marked"
          value={notMarkedCount}
          icon={<ClipboardCheck size={22} />}
          color="orange"
        />

      </div>

      {/* Attendance Progress */}
      <div className="rounded-2xl border border-[#E7E4DC] bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-[#203638]">
              Attendance Progress
            </h2>

            <p className="mt-1 text-sm text-[#899493]">
              Attendance summary for selected date
            </p>
          </div>

          <span className="text-2xl font-bold text-[#2D7772]">
            {students.length > 0
              ? Math.round((presentCount / students.length) * 100)
              : 0}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-[#F0EEE8]">
          <div
            className="h-full rounded-full bg-[#39856A] transition-all duration-500"
            style={{
              width: `${
                students.length > 0
                  ? (presentCount / students.length) * 100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>

      {/* Attendance Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E7E4DC] bg-white">

        {/* Table Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#EEECE6] p-6 lg:flex-row lg:items-center">

          <div>
            <h2 className="text-xl font-bold text-[#203638]">
              Student Attendance
            </h2>

            <p className="mt-1 text-sm text-[#899493]">
              Mark attendance for all students.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={handleMarkAllPresent}
              disabled={students.length === 0}
              className="flex items-center gap-2 rounded-xl bg-[#39856A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2D7059] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCheck size={17} />
              Mark All Present
            </button>

            <button
              onClick={handleMarkAllAbsent}
              disabled={students.length === 0}
              className="flex items-center gap-2 rounded-xl bg-[#D45E61] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#B94A4D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X size={17} />
              Mark All Absent
            </button>

          </div>
        </div>

        {/* Search */}
        <div className="border-b border-[#EEECE6] p-5">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
            />

            <input
              type="text"
              placeholder="Search student name or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[#E7E4DC] py-3 pl-11 pr-4 text-sm text-[#203638] outline-none transition focus:border-[#2D7772]"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left">

            <thead className="bg-[#F8F7F3]">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#899493]">
                  Student
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#899493]">
                  Student ID
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#899493]">
                  Course
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#899493]">
                  Status
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#899493]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EEECE6]">

              {filteredStudents.map((student) => {
                const record = getStudentAttendance(student.id);
                const status = record?.status;

                return (
                  <tr
                    key={student.id}
                    className="transition hover:bg-[#FAF9F6]"
                  >

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EFEB] font-bold text-[#2D7772]">
                          {student.name?.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-[#203638]">
                            {student.name}
                          </p>

                          <p className="text-xs text-[#899493]">
                            {student.email}
                          </p>
                        </div>

                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-[#526665]">
                      {student.studentId}
                    </td>

                    <td className="px-6 py-5 text-sm text-[#526665]">
                      {student.course}
                    </td>

                    <td className="px-6 py-5">

                      {status === "Present" ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#E7F3EC] px-3 py-2 text-xs font-bold text-[#39856A]">
                          <Check size={14} />
                          Present
                        </span>
                      ) : status === "Absent" ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#FBEAEA] px-3 py-2 text-xs font-bold text-[#D45E61]">
                          <X size={14} />
                          Absent
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#F1F0EC] px-3 py-2 text-xs font-bold text-[#899493]">
                          Not Marked
                        </span>
                      )}

                    </td>

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-2">

                        <button
                          onClick={() =>
                            handleAttendance(student.id, "Present")
                          }
                          className={`rounded-lg p-2 transition ${
                            status === "Present"
                              ? "bg-[#39856A] text-white"
                              : "bg-[#E7F3EC] text-[#39856A] hover:bg-[#39856A] hover:text-white"
                          }`}
                          title="Mark Present"
                        >
                          <Check size={17} />
                        </button>

                        <button
                          onClick={() =>
                            handleAttendance(student.id, "Absent")
                          }
                          className={`rounded-lg p-2 transition ${
                            status === "Absent"
                              ? "bg-[#D45E61] text-white"
                              : "bg-[#FBEAEA] text-[#D45E61] hover:bg-[#D45E61] hover:text-white"
                          }`}
                          title="Mark Absent"
                        >
                          <X size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>
                );
              })}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-12 text-center text-sm text-[#899493]"
                  >
                    {students.length === 0
                      ? "No students found. Add students first."
                      : "No students match your search."}
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="border-t border-[#EEECE6] bg-[#FAF9F6] px-6 py-4">
          <p className="text-sm text-[#899493]">
            Showing{" "}
            <span className="font-bold text-[#203638]">
              {filteredStudents.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#203638]">
              {students.length}
            </span>{" "}
            students
          </p>
        </div>

      </div>

    </div>
  );
}

// Statistics Card
function StatCard({ title, value, icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-[#E7E4DC] bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#899493]">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-[#203638]">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${styles[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
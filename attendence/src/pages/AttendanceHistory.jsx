import { useMemo, useState } from "react";
import {
  CalendarDays,
  Users,
  UserCheck,
  UserX,
  Search,
  ClipboardList,
  TrendingUp,
  Filter,
  ChevronDown,
  X,
} from "lucide-react";
import { useStudents } from "../context/StudentContext";

export default function AttendanceHistory() {
  const { students, attendance } = useStudents();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const getStudent = (studentId) =>
    students.find((student) => student.id === studentId);

  const filteredRecords = useMemo(() => {
    return attendance
      .filter((record) => {
        const student = students.find(
          (item) => item.id === record.studentId
        );

        const searchValue = search.toLowerCase();

        const matchesSearch =
          student?.name?.toLowerCase().includes(searchValue) ||
          student?.studentId?.toLowerCase().includes(searchValue);

        const matchesStatus =
          statusFilter === "All" || record.status === statusFilter;

        const matchesDate =
          !dateFilter || record.date === dateFilter;

        return (
          student &&
          matchesSearch &&
          matchesStatus &&
          matchesDate
        );
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [attendance, students, search, statusFilter, dateFilter]);

  const totalPresent = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const totalAbsent = attendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const totalRecords = totalPresent + totalAbsent;

  const overallPercentage =
    totalRecords > 0
      ? Math.round((totalPresent / totalRecords) * 100)
      : 0;

  const studentHistory = selectedStudent
    ? attendance
        .filter(
          (record) => record.studentId === selectedStudent.id
        )
        .sort((a, b) => b.date.localeCompare(a.date))
    : [];

  const studentPresent = studentHistory.filter(
    (record) => record.status === "Present"
  ).length;

  const studentAbsent = studentHistory.filter(
    (record) => record.status === "Absent"
  ).length;

  const studentPercentage =
    studentHistory.length > 0
      ? Math.round(
          (studentPresent / studentHistory.length) * 100
        )
      : 0;

  const groupedRecords = filteredRecords.reduce((groups, record) => {
    if (!groups[record.date]) {
      groups[record.date] = [];
    }

    groups[record.date].push(record);

    return groups;
  }, {});

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm font-semibold tracking-wider text-[#C17B50]">
          ATTENDANCE REPORTS
        </p>

        <h1 className="text-3xl font-bold text-[#203638]">
          Attendance History
        </h1>

        <p className="mt-2 text-sm text-[#899493]">
          Review attendance records and monitor student participation.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9F1EF] text-[#2D7772]">
            <ClipboardList size={22} />
          </div>

          <h2 className="mt-5 text-3xl font-bold text-[#203638]">
            {totalRecords}
          </h2>

          <p className="mt-1 text-sm text-[#899493]">
            Total Records
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F3ED] text-[#39856A]">
            <UserCheck size={22} />
          </div>

          <h2 className="mt-5 text-3xl font-bold text-[#203638]">
            {totalPresent}
          </h2>

          <p className="mt-1 text-sm text-[#899493]">
            Present Records
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCEDEC] text-[#D45E61]">
            <UserX size={22} />
          </div>

          <h2 className="mt-5 text-3xl font-bold text-[#203638]">
            {totalAbsent}
          </h2>

          <p className="mt-1 text-sm text-[#899493]">
            Absent Records
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EDE5] text-[#C17B50]">
            <TrendingUp size={22} />
          </div>

          <h2 className="mt-5 text-3xl font-bold text-[#203638]">
            {overallPercentage}%
          </h2>

          <p className="mt-1 text-sm text-[#899493]">
            Overall Attendance
          </p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="rounded-2xl border border-[#E9E5DC] bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-[#203638]">
              Overall Attendance Rate
            </h2>

            <p className="mt-1 text-xs text-[#899493]">
              Based on all recorded attendance entries.
            </p>
          </div>

          <span className="text-2xl font-bold text-[#2D7772]">
            {overallPercentage}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-[#F0EDE7]">
          <div
            className="h-full rounded-full bg-[#39856A] transition-all duration-500"
            style={{ width: `${overallPercentage}%` }}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-[#C17B50]" />

          <h2 className="font-bold text-[#203638]">
            Filter Attendance Records
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
            />

            <input
              type="text"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[#E9E5DC] bg-[#FAF9F6] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#C17B50]"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#E9E5DC] bg-[#FAF9F6] px-4 py-3 text-sm text-[#203638] outline-none focus:border-[#C17B50]"
            >
              <option value="All">All Statuses</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#899493]"
            />
          </div>

          <div className="relative">
            <CalendarDays
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
            />

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full rounded-xl border border-[#E9E5DC] bg-[#FAF9F6] py-3 pl-11 pr-4 text-sm text-[#203638] outline-none focus:border-[#C17B50]"
            />
          </div>
        </div>

        {(search || statusFilter !== "All" || dateFilter) && (
          <button
            onClick={() => {
              setSearch("");
              setStatusFilter("All");
              setDateFilter("");
            }}
            className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#C17B50] hover:text-[#A6653E]"
          >
            <X size={15} />
            Clear Filters
          </button>
        )}
      </div>

      {/* Attendance Records */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#203638]">
            Attendance Records
          </h2>

          <span className="rounded-lg bg-[#E9F1EF] px-3 py-2 text-xs font-semibold text-[#2D7772]">
            {filteredRecords.length} Records
          </span>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="rounded-2xl border border-[#E9E5DC] bg-white px-5 py-16 text-center shadow-sm">
            <ClipboardList
              size={38}
              className="mx-auto mb-4 text-[#899493]"
            />

            <h3 className="font-bold text-[#203638]">
              No attendance records found
            </h3>

            <p className="mt-2 text-sm text-[#899493]">
              Mark student attendance to see records here.
            </p>
          </div>
        ) : (
          Object.entries(groupedRecords).map(([date, records]) => (
            <div
              key={date}
              className="overflow-hidden rounded-2xl border border-[#E9E5DC] bg-white shadow-sm"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-[#EEEAE2] bg-[#FAF9F6] px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8EDE5] text-[#C17B50]">
                    <CalendarDays size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#203638]">
                      {formatDate(date)}
                    </h3>

                    <p className="mt-1 text-xs text-[#899493]">
                      {records.length} attendance entries
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 text-xs font-semibold">
                  <span className="text-[#39856A]">
                    {records.filter((r) => r.status === "Present").length} Present
                  </span>

                  <span className="text-[#D45E61]">
                    {records.filter((r) => r.status === "Absent").length} Absent
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead>
                    <tr className="text-xs uppercase tracking-wider text-[#899493]">
                      <th className="px-6 py-4 font-semibold">Student</th>
                      <th className="px-6 py-4 font-semibold">Student ID</th>
                      <th className="px-6 py-4 font-semibold">Course</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 text-right font-semibold">
                        Details
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {records.map((record) => {
                      const student = getStudent(record.studentId);

                      return (
                        <tr
                          key={record.id}
                          className="border-t border-[#F0EDE7] hover:bg-[#FCFBF8]"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F1EF] font-bold text-[#2D7772]">
                                {student?.name?.charAt(0)?.toUpperCase() || "S"}
                              </div>

                              <span className="text-sm font-semibold text-[#203638]">
                                {student?.name || "Deleted Student"}
                              </span>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-[#526565]">
                            {student?.studentId || "—"}
                          </td>

                          <td className="px-6 py-4 text-sm text-[#526565]">
                            {student?.course || "—"}
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                                record.status === "Present"
                                  ? "bg-[#E8F3ED] text-[#39856A]"
                                  : "bg-[#FCEDEC] text-[#D45E61]"
                              }`}
                            >
                              {record.status}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-right">
                            {student && (
                              <button
                                onClick={() => setSelectedStudent(student)}
                                className="text-xs font-semibold text-[#2D7772] hover:text-[#C17B50]"
                              >
                                View History
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Individual Student History Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102F32]/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#102F32] p-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#E4B58D]">
                  STUDENT REPORT
                </p>

                <h2 className="mt-2 text-xl font-bold text-white">
                  {selectedStudent.name}
                </h2>

                <p className="mt-1 text-sm text-[#C5D2CF]">
                  {selectedStudent.studentId}
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <X size={19} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-3">
              <div className="rounded-xl bg-[#E8F3ED] p-4">
                <UserCheck size={20} className="text-[#39856A]" />
                <h3 className="mt-3 text-2xl font-bold text-[#203638]">
                  {studentPresent}
                </h3>
                <p className="text-xs text-[#71817C]">Present Days</p>
              </div>

              <div className="rounded-xl bg-[#FCEDEC] p-4">
                <UserX size={20} className="text-[#D45E61]" />
                <h3 className="mt-3 text-2xl font-bold text-[#203638]">
                  {studentAbsent}
                </h3>
                <p className="text-xs text-[#71817C]">Absent Days</p>
              </div>

              <div className="rounded-xl bg-[#F8EDE5] p-4">
                <TrendingUp size={20} className="text-[#C17B50]" />
                <h3 className="mt-3 text-2xl font-bold text-[#203638]">
                  {studentPercentage}%
                </h3>
                <p className="text-xs text-[#71817C]">Attendance Rate</p>
              </div>
            </div>

            <div className="px-5 pb-6">
              <h3 className="mb-4 font-bold text-[#203638]">
                Attendance Timeline
              </h3>

              {studentHistory.length === 0 ? (
                <p className="rounded-xl bg-[#FAF9F6] p-6 text-center text-sm text-[#899493]">
                  No attendance records for this student.
                </p>
              ) : (
                <div className="space-y-3">
                  {studentHistory.map((record) => (
                    <div
                      key={record.id}
                      className="flex items-center justify-between rounded-xl border border-[#EEEAE2] p-4"
                    >
                      <div className="flex items-center gap-3">
                        <CalendarDays
                          size={18}
                          className="text-[#C17B50]"
                        />

                        <span className="text-sm font-medium text-[#203638]">
                          {formatDate(record.date)}
                        </span>
                      </div>

                      <span
                        className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                          record.status === "Present"
                            ? "bg-[#E8F3ED] text-[#39856A]"
                            : "bg-[#FCEDEC] text-[#D45E61]"
                        }`}
                      >
                        {record.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
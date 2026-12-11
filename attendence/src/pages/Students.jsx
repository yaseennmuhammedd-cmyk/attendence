import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Users,
  Mail,
  Phone,
  BookOpen,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  UserRound,
} from "lucide-react";
import { useStudents } from "../context/StudentContext";

export default function Students() {
  const { students, editStudent, deleteStudent } = useStudents();

  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    email: "",
    phone: "",
    course: "",
    joiningDate: "",
  });

  const filteredStudents = students.filter((student) => {
    const value = search.toLowerCase();

    return (
      student.name?.toLowerCase().includes(value) ||
      student.studentId?.toLowerCase().includes(value) ||
      student.course?.toLowerCase().includes(value)
    );
  });

  const openEditModal = (student) => {
    setSelectedStudent(student);
    setFormData({
      studentId: student.studentId || "",
      name: student.name || "",
      email: student.email || "",
      phone: student.phone || "",
      course: student.course || "",
      joiningDate: student.joiningDate || "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (
      !formData.studentId.trim() ||
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.course.trim() ||
      !formData.joiningDate
    ) {
      alert("Please fill in all fields.");
      return;
    }

    editStudent(selectedStudent.id, formData);
    setSelectedStudent(null);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmed) {
      deleteStudent(id);
    }
  };

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-[#C17B50]">
            STUDENT DIRECTORY
          </p>

          <h1 className="text-3xl font-bold text-[#203638]">
            Student Management
          </h1>

          <p className="mt-2 text-sm text-[#899493]">
            Manage student information and academic details.
          </p>
        </div>

        <Link
          to="/add-student"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#102F32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2D7772]"
        >
          <Plus size={19} />
          Add New Student
        </Link>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9F1EF] text-[#2D7772]">
            <Users size={23} />
          </div>

          <div>
            <p className="text-sm text-[#899493]">Total Students</p>
            <h2 className="mt-1 text-2xl font-bold text-[#203638]">
              {students.length}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EDE5] text-[#C17B50]">
            <BookOpen size={23} />
          </div>

          <div>
            <p className="text-sm text-[#899493]">Courses Enrolled</p>
            <h2 className="mt-1 text-2xl font-bold text-[#203638]">
              {new Set(students.map((student) => student.course)).size}
            </h2>
          </div>
        </div>
      </div>

      {/* Student List */}
      <div className="overflow-hidden rounded-2xl border border-[#E9E5DC] bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EEEAE2] p-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#203638]">
              All Students
            </h2>
            <p className="mt-1 text-sm text-[#899493]">
              {filteredStudents.length} students found
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
            />

            <input
              type="text"
              placeholder="Search name, ID or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[#E9E5DC] bg-[#FAF9F6] py-3 pl-11 pr-4 text-sm text-[#203638] outline-none transition focus:border-[#C17B50]"
            />
          </div>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4F2EC] text-[#899493]">
              <Users size={30} />
            </div>

            <h3 className="text-lg font-bold text-[#203638]">
              {search ? "No students found" : "No students added yet"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-[#899493]">
              {search
                ? "Try searching with another name, student ID or course."
                : "Start building your student directory by adding your first student."}
            </p>

            {!search && (
              <Link
                to="/add-student"
                className="mt-5 flex items-center gap-2 rounded-xl bg-[#102F32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2D7772]"
              >
                <Plus size={18} />
                Add Student
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#FAF9F6]">
                <tr className="text-xs uppercase tracking-wider text-[#899493]">
                  <th className="px-6 py-4 font-semibold">Student</th>
                  <th className="px-6 py-4 font-semibold">Student ID</th>
                  <th className="px-6 py-4 font-semibold">Contact</th>
                  <th className="px-6 py-4 font-semibold">Course</th>
                  <th className="px-6 py-4 font-semibold">Joining Date</th>
                  <th className="px-6 py-4 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-t border-[#F0EDE7] transition hover:bg-[#FCFBF8]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9F1EF] font-bold text-[#2D7772]">
                          {student.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>

                        <div>
                          <p className="font-semibold text-[#203638]">
                            {student.name}
                          </p>
                          <p className="mt-1 text-xs text-[#899493]">
                            Student
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-[#F4F2EC] px-3 py-2 text-xs font-semibold text-[#203638]">
                        {student.studentId}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <p className="flex items-center gap-2 text-xs text-[#526565]">
                          <Mail size={14} />
                          {student.email}
                        </p>

                        <p className="flex items-center gap-2 text-xs text-[#526565]">
                          <Phone size={14} />
                          {student.phone}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-[#F8EDE5] px-3 py-2 text-xs font-semibold text-[#A6653E]">
                        {student.course}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <p className="flex items-center gap-2 text-xs text-[#526565]">
                        <CalendarDays size={15} />
                        {student.joiningDate}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openEditModal(student)}
                          title="Edit student"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9F1EF] text-[#2D7772] transition hover:bg-[#D7E8E3]"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(student.id)}
                          title="Delete student"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FCEDEC] text-[#D45E61] transition hover:bg-[#F8DAD8]"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Student Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102F32]/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EEEAE2] p-6">
              <div>
                <h2 className="text-xl font-bold text-[#203638]">
                  Edit Student
                </h2>
                <p className="mt-1 text-sm text-[#899493]">
                  Update student information.
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F2EC] text-[#526565] hover:bg-[#FCEDEC] hover:text-[#D45E61]"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-5 p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  {
                    label: "Student ID",
                    name: "studentId",
                    placeholder: "STU-001",
                    type: "text",
                  },
                  {
                    label: "Full Name",
                    name: "name",
                    placeholder: "Enter student name",
                    type: "text",
                  },
                  {
                    label: "Email Address",
                    name: "email",
                    placeholder: "student@email.com",
                    type: "email",
                  },
                  {
                    label: "Phone Number",
                    name: "phone",
                    placeholder: "Enter phone number",
                    type: "tel",
                  },
                  {
                    label: "Course",
                    name: "course",
                    placeholder: "Enter course",
                    type: "text",
                  },
                  {
                    label: "Joining Date",
                    name: "joiningDate",
                    type: "date",
                  },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-[#203638]">
                      {field.label}
                    </label>

                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className="w-full rounded-xl border border-[#E9E5DC] bg-[#FAF9F6] px-4 py-3 text-sm text-[#203638] outline-none transition focus:border-[#C17B50]"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 border-t border-[#EEEAE2] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-xl border border-[#E9E5DC] px-5 py-3 text-sm font-semibold text-[#526565] hover:bg-[#F4F2EC]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#102F32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2D7772]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
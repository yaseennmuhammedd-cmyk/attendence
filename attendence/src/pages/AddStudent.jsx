
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  UserPlus,
  ArrowLeft,
  User,
  Mail,
  Phone,
  GraduationCap,
  Hash,
  CalendarDays,
  Save,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import { useStudents } from "../context/StudentContext";

export default function AddStudent() {
  const navigate = useNavigate();
  const { students, addStudent, settings } = useStudents();

  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    email: "",
    phone: "",
    course: settings?.courseName || "",
    joiningDate: new Date().toISOString().split("T")[0],
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Student ID validation
  const validateStudentId = (studentId) => {
    const id = studentId.trim();

    if (!id) {
      return "Student ID is required.";
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(id)) {
      return "Student ID can contain only letters, numbers, hyphens and underscores.";
    }

    const duplicate = students.some(
      (student) =>
        student.studentId?.trim().toLowerCase() === id.toLowerCase()
    );

    if (duplicate) {
      return "This Student ID already exists.";
    }

    return "";
  };

  const validateForm = () => {
    const newErrors = {};

    const studentIdError = validateStudentId(formData.studentId);

    if (studentIdError) {
      newErrors.studentId = studentIdError;
    }

    if (!formData.name.trim()) {
      newErrors.name = "Student name is required.";
    } else if (!/^[a-zA-Z\s.'-]+$/.test(formData.name.trim())) {
      newErrors.name = "Please enter a valid student name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Phone number must contain exactly 10 digits.";
    }

    if (!formData.course.trim()) {
      newErrors.course = "Course name is required.";
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate = "Joining date is required.";
    } else if (
      formData.joiningDate >
      new Date().toISOString().split("T")[0]
    ) {
      newErrors.joiningDate = "Joining date cannot be in the future.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    addStudent({
      studentId: formData.studentId.trim().toUpperCase(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      course: formData.course.trim(),
      joiningDate: formData.joiningDate,
    });

    navigate("/students");
  };

  const inputClass = (field) =>
    `w-full rounded-xl border ${
      errors[field] ? "border-red-400" : "border-[#E9E5DC]"
    } bg-[#FAF9F6] px-4 py-3 text-sm text-[#203638] outline-none transition focus:border-[#2D7772] focus:ring-2 focus:ring-[#2D7772]/10`;

  const fields = [
    {
      name: "studentId",
      label: "Student ID",
      placeholder: "Example: STU001",
      icon: Hash,
      type: "text",
    },
    {
      name: "name",
      label: "Full Name",
      placeholder: "Enter student name",
      icon: User,
      type: "text",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "student@example.com",
      icon: Mail,
      type: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "Enter 10 digit phone number",
      icon: Phone,
      type: "tel",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-7">

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#C17B50]">
            STUDENT MANAGEMENT
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#203638]">
            Add New Student
          </h1>

          <p className="mt-2 text-sm text-[#899493]">
            Register a new student and add their academic information.
          </p>
        </div>

        <Link
          to="/students"
          className="flex items-center gap-2 rounded-xl border border-[#E9E5DC] bg-white px-4 py-3 text-sm font-semibold text-[#536765] shadow-sm transition hover:bg-[#FAF9F6]"
        >
          <ArrowLeft size={17} />
          Back to Students
        </Link>
      </div>

      {/* FORM CARD */}
      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-[#E9E5DC] bg-white shadow-sm"
      >
        {/* CARD HEADER */}
        <div className="flex items-center gap-4 border-b border-[#F0EEE8] p-6">
          <div className="rounded-xl bg-[#EAF1EF] p-3 text-[#2D7772]">
            <UserPlus size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#203638]">
              Student Information
            </h2>

            <p className="mt-1 text-xs text-[#899493]">
              Fields marked with * are mandatory.
            </p>
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-8">

          {/* PERSONAL DETAILS */}
          <section>
            <div className="mb-5 flex items-center gap-2">
              <User size={17} className="text-[#C17B50]" />
              <h3 className="font-bold text-[#203638]">
                Personal Details
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {fields.map((field) => {
                const Icon = field.icon;

                return (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-[#536765]">
                      {field.label} *
                    </label>

                    <div className="relative">
                      <Icon
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
                      />

                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        maxLength={
                          field.name === "phone" ? 10 : undefined
                        }
                        className={`${inputClass(field.name)} pl-11`}
                      />
                    </div>

                    {errors[field.name] && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-500">
                        <AlertCircle size={13} />
                        {errors[field.name]}
                      </p>
                    )}

                    {field.name === "studentId" && !errors.studentId && (
                      <p className="mt-2 text-xs text-[#899493]">
                        Student ID must be unique.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ACADEMIC DETAILS */}
          <section>
            <div className="mb-5 flex items-center gap-2">
              <GraduationCap size={18} className="text-[#C17B50]" />
              <h3 className="font-bold text-[#203638]">
                Academic Details
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* COURSE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#536765]">
                  Course *
                </label>

                <div className="relative">
                  <GraduationCap
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
                  />

                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    placeholder="Enter course name"
                    className={`${inputClass("course")} pl-11`}
                  />
                </div>

                {errors.course && (
                  <p className="mt-2 text-xs font-medium text-red-500">
                    {errors.course}
                  </p>
                )}
              </div>

              {/* JOINING DATE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#536765]">
                  Joining Date *
                </label>

                <div className="relative">
                  <CalendarDays
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
                  />

                  <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    max={new Date().toISOString().split("T")[0]}
                    className={`${inputClass("joiningDate")} pl-11`}
                  />
                </div>

                {errors.joiningDate && (
                  <p className="mt-2 text-xs font-medium text-red-500">
                    {errors.joiningDate}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* INFORMATION NOTE */}
          <div className="flex gap-3 rounded-xl border border-[#DCEBE3] bg-[#F0F6F2] p-4">
            <CheckCircle
              size={20}
              className="mt-0.5 shrink-0 text-[#39856A]"
            />

            <div>
              <p className="text-sm font-semibold text-[#39856A]">
                Registration Information
              </p>

              <p className="mt-1 text-xs leading-5 text-[#6F8980]">
                Make sure the Student ID is correct and unique.
                Student information will be saved in your application.
              </p>
            </div>
          </div>

        </div>

        {/* FORM ACTIONS */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#F0EEE8] bg-[#FAF9F6] px-6 py-5 sm:flex-row sm:px-8">

          <Link
            to="/students"
            className="rounded-xl border border-[#E9E5DC] bg-white px-6 py-3 text-center text-sm font-semibold text-[#536765] transition hover:bg-[#F4F2EC]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#102F32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2D7772]"
          >
            <Save size={17} />
            Save Student
          </button>

        </div>
      </form>
    </div>
  );
}

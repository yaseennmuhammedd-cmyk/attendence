import { useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  BookOpen,
  Save,
  RotateCcw,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { useStudents } from "../context/StudentContext";

export default function Settings() {
  const {
    settings,
    updateSettings,
    resetAttendance,
    resetAllData,
    students,
    attendance,
  } = useStudents();

  const [formData, setFormData] = useState({
    instituteName: settings.instituteName || "",
    courseName: settings.courseName || "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.instituteName.trim() || !formData.courseName.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }

    updateSettings({
      instituteName: formData.instituteName.trim(),
      courseName: formData.courseName.trim(),
    });

    setMessage("Settings updated successfully.");
  };

  const handleResetAttendance = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete all attendance records? This action cannot be undone."
    );

    if (confirmed) {
      resetAttendance();
      setMessage("All attendance records have been reset.");
    }
  };

  const handleResetAll = () => {
    const confirmed = window.confirm(
      "This will permanently delete all student records and attendance records. Are you sure?"
    );

    if (confirmed) {
      resetAllData();
      setMessage("All student and attendance data have been deleted.");
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm font-semibold tracking-wider text-[#C17B50]">
          SYSTEM PREFERENCES
        </p>

        <h1 className="text-3xl font-bold text-[#203638]">
          Settings
        </h1>

        <p className="mt-2 text-sm text-[#899493]">
          Manage institute information and application data.
        </p>
      </div>

      {/* Status Message */}
      {message && (
        <div
          className={`flex items-center gap-3 rounded-xl border p-4 text-sm font-medium ${
            message.includes("successfully") ||
            message.includes("reset") ||
            message.includes("deleted")
              ? "border-[#DCE9E4] bg-[#F0F6F3] text-[#39856A]"
              : "border-red-200 bg-red-50 text-red-600"
          }`}
        >
          <CheckCircle2 size={19} />
          {message}
        </div>
      )}

      {/* Institute Settings */}
      <div className="overflow-hidden rounded-2xl border border-[#E9E5DC] bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-[#EEEAE2] p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9F1EF] text-[#2D7772]">
            <Building2 size={23} />
          </div>

          <div>
            <h2 className="font-bold text-[#203638]">
              Institute Information
            </h2>

            <p className="mt-1 text-sm text-[#899493]">
              Customize your academic institution details.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6 p-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#203638]">
              Institute Name
            </label>

            <div className="relative">
              <Building2
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
              />

              <input
                type="text"
                name="instituteName"
                value={formData.instituteName}
                onChange={handleChange}
                placeholder="Enter institute name"
                required
                className="w-full rounded-xl border border-[#E9E5DC] bg-[#FAF9F6] py-3.5 pl-12 pr-4 text-sm text-[#203638] outline-none transition focus:border-[#C17B50]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#203638]">
              Default Course Name
            </label>

            <div className="relative">
              <BookOpen
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899493]"
              />

              <input
                type="text"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                placeholder="Enter default course name"
                required
                className="w-full rounded-xl border border-[#E9E5DC] bg-[#FAF9F6] py-3.5 pl-12 pr-4 text-sm text-[#203638] outline-none transition focus:border-[#C17B50]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#EEEAE2] pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-[#899493]">
              Changes are saved in your browser's LocalStorage.
            </p>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#102F32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2D7772]"
            >
              <Save size={17} />
              Save Settings
            </button>
          </div>
        </form>
      </div>

      {/* Data Overview */}
      <div className="rounded-2xl border border-[#E9E5DC] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EDE5] text-[#C17B50]">
            <SettingsIcon size={23} />
          </div>

          <div>
            <h2 className="font-bold text-[#203638]">
              Application Data
            </h2>

            <p className="mt-1 text-sm text-[#899493]">
              Current records stored in this application.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#FAF9F6] p-5">
            <p className="text-sm text-[#899493]">
              Registered Students
            </p>

            <h3 className="mt-2 text-3xl font-bold text-[#203638]">
              {students.length}
            </h3>
          </div>

          <div className="rounded-xl bg-[#FAF9F6] p-5">
            <p className="text-sm text-[#899493]">
              Attendance Records
            </p>

            <h3 className="mt-2 text-3xl font-bold text-[#203638]">
              {attendance.length}
            </h3>
          </div>
        </div>
      </div>

      {/* Attendance Reset */}
      <div className="overflow-hidden rounded-2xl border border-[#F0DCCB] bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-[#F0E5DB] p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EDE5] text-[#C17B50]">
            <RotateCcw size={23} />
          </div>

          <div>
            <h2 className="font-bold text-[#203638]">
              Reset Attendance
            </h2>

            <p className="mt-1 text-sm text-[#899493]">
              Clear all previously recorded attendance entries.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#203638]">
              Delete attendance history
            </p>

            <p className="mt-1 max-w-lg text-xs leading-5 text-[#899493]">
              This removes all present and absent records. Your student
              information and institute settings will remain unchanged.
            </p>
          </div>

          <button
            onClick={handleResetAttendance}
            disabled={attendance.length === 0}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#E8C8B2] px-5 py-3 text-sm font-semibold text-[#A6653E] transition hover:bg-[#F8EDE5] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw size={17} />
            Reset Attendance
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="overflow-hidden rounded-2xl border border-[#F2D4D2] bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-[#F5E2E0] bg-[#FFF9F8] p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCEDEC] text-[#D45E61]">
            <AlertTriangle size={23} />
          </div>

          <div>
            <h2 className="font-bold text-[#D45E61]">
              Danger Zone
            </h2>

            <p className="mt-1 text-sm text-[#899493]">
              Permanent actions that affect application data.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#203638]">
              Delete all application records
            </p>

            <p className="mt-1 max-w-lg text-xs leading-5 text-[#899493]">
              Permanently deletes all student information and attendance
              history. Your institute settings will remain unchanged.
            </p>
          </div>

          <button
            onClick={handleResetAll}
            disabled={students.length === 0 && attendance.length === 0}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D45E61] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B9474B] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 size={17} />
            Delete All Data
          </button>
        </div>
      </div>

      {/* Security Note */}
      <div className="flex gap-3 rounded-2xl border border-[#DCE9E4] bg-[#F0F6F3] p-5">
        <ShieldCheck
          size={22}
          className="mt-0.5 shrink-0 text-[#39856A]"
        />

        <div>
          <h3 className="text-sm font-bold text-[#203638]">
            Data Storage Information
          </h3>

          <p className="mt-1 text-xs leading-5 text-[#71817C]">
            This application uses browser LocalStorage. Data is stored
            locally in the current browser and is not automatically
            synchronized with other devices or browsers.
          </p>
        </div>
      </div>
    </div>
  );
}
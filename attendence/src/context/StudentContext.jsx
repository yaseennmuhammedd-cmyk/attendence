import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const StudentContext = createContext();

const getStoredData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const getTodayDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() =>
    getStoredData("students", [])
  );

  const [attendance, setAttendance] = useState(() =>
    getStoredData("attendance", [])
  );

  const [settings, setSettings] = useState(() =>
    getStoredData("settings", {
      instituteName: "Your Institute",
      courseName: "React JS",
    })
  );

  // Save data automatically
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  // Add student
  const addStudent = (studentData) => {
    const newStudent = {
      ...studentData,
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
    };

    setStudents((prev) => [...prev, newStudent]);

    return newStudent;
  };

  // Edit student
  const editStudent = (id, updatedData) => {
    setStudents((prev) =>
      prev.map((student) =>
        String(student.id) === String(id)
          ? { ...student, ...updatedData }
          : student
      )
    );
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents((prev) =>
      prev.filter(
        (student) => String(student.id) !== String(id)
      )
    );

    setAttendance((prev) =>
      prev.filter(
        (record) => String(record.studentId) !== String(id)
      )
    );
  };

  // Mark attendance for one student
  const markAttendance = (studentId, date, status) => {
    setAttendance((prev) => {
      const exists = prev.some(
        (record) =>
          String(record.studentId) === String(studentId) &&
          record.date === date
      );

      if (exists) {
        return prev.map((record) =>
          String(record.studentId) === String(studentId) &&
          record.date === date
            ? { ...record, status }
            : record
        );
      }

      return [
        ...prev,
        {
          studentId,
          date,
          status,
        },
      ];
    });
  };

  // Mark all students present or absent
  const markAllAttendance = (date, status) => {
    setAttendance((prev) => {
      // Keep attendance from other dates
      const otherDates = prev.filter(
        (record) => record.date !== date
      );

      // Create attendance records for every student
      const updatedRecords = students.map((student) => ({
        studentId: student.id,
        date,
        status,
      }));

      return [...otherDates, ...updatedRecords];
    });
  };

  // Get today's attendance
  const todayAttendance = useMemo(() => {
    const today = getTodayDate();

    return attendance.filter(
      (record) => record.date === today
    );
  }, [attendance]);

  const presentStudents = todayAttendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentStudents = todayAttendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const attendancePercentage =
    students.length > 0
      ? Math.round((presentStudents / students.length) * 100)
      : 0;

  // Update settings
  const updateSettings = (newSettings) => {
    setSettings((prev) => ({
      ...prev,
      ...newSettings,
    }));
  };

  // Reset attendance
  const resetAttendance = (date) => {
    if (date) {
      setAttendance((prev) =>
        prev.filter((record) => record.date !== date)
      );
    } else {
      setAttendance([]);
    }
  };

  // Reset all application data
  const resetAllData = () => {
    setStudents([]);
    setAttendance([]);

    setSettings({
      instituteName: "Your Institute",
      courseName: "React JS",
    });
  };

  const value = {
    students,
    attendance,
    settings,

    todayAttendance,
    presentStudents,
    absentStudents,
    attendancePercentage,

    addStudent,
    editStudent,
    deleteStudent,

    markAttendance,
    markAllAttendance,

    updateSettings,
    resetAttendance,
    resetAllData,
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}

export const useStudents = () => {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error(
      "useStudents must be used inside StudentProvider"
    );
  }

  return context;
};
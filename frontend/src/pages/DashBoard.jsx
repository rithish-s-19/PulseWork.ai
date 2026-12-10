import { useState, useEffect } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import socket from "../services/socket.js";

const DashBoard = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    document.title = `Student Count: ${students.length}`;
  }, [students]);

  const addStudent = (student) => {
    setStudents((previousStudents) => [...previousStudents, student]);
  };

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.log("Socket error:", error.message);
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
      socket.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 rounded-lg border border-gray-200 bg-white p-6">
      <div className="text-center">
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-600">
          Quick local preview ({students.length} added)
        </p>
      </div>

      <div className="flex w-full flex-wrap items-start justify-center gap-6">
        <StudentForm addOn={addStudent} />

        <div className="flex flex-1 flex-col gap-3">
          {students.map((s, index) => (
            <StudentCard key={index} {...s} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashBoard;

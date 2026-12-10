import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/StudentApi";

function Students({ user }) {
  const isAdmin = user?.role === "admin";
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    age: "",
  });
  const [editId, setEditId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
      setErrorMessage("");
    } catch (error) {
      const status = error.response?.status;
      if (status === 401) {
        setErrorMessage("Please login first to view and manage students.");
      } else {
        setErrorMessage(
          error.response?.data?.message || "Failed to load students."
        );
      }
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await getStudents();
        if (active) {
          setStudents(Array.isArray(data) ? data : []);
          setErrorMessage("");
        }
      } catch (error) {
        if (active) {
          const status = error.response?.status;
          if (status === 401) {
            setErrorMessage("Please login first to view and manage students.");
          } else {
            setErrorMessage(
              error.response?.data?.message || "Failed to load students."
            );
          }
          setStudents([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setStatusMessage("");
    setSubmitting(true);
    try {
      const studentData = {
        ...formData,
        age: Number(formData.age),
      };

      if (editId) {
        await updateStudent(editId, studentData);
        setStatusMessage("Student updated successfully.");
      } else {
        await addStudent(studentData);
        setStatusMessage("Student added successfully.");
      }

      setFormData({ name: "", email: "", department: "", age: "" });
      setEditId(null);
      await loadStudents();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (student) => {
    setErrorMessage("");
    setStatusMessage("");
    setFormData({
      name: student.name || "",
      email: student.email || "",
      department: student.department || "",
      age: student.age ?? "",
    });
    setEditId(student._id || student.id);
  };

  const handleCancel = () => {
    setEditId(null);
    setFormData({ name: "", email: "", department: "", age: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    setErrorMessage("");
    setStatusMessage("");
    try {
      await deleteStudent(id);
      setStatusMessage("Student deleted successfully.");
      await loadStudents();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Error deleting student.");
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-lg font-semibold text-gray-900">Students</h1>
        <p className="mt-1 text-sm text-gray-600">
          {editId ? "Edit student details" : "Add a new student"}
        </p>
      </div>

      {errorMessage && (
        <div role="alert" className="mx-auto my-4 max-w-md rounded border border-red-200 bg-red-50 p-3 text-center text-sm text-red-700">
          {errorMessage}{" "}
          {errorMessage.includes("login") && (
            <Link to="/login" className="font-medium underline">
              Go to Login
            </Link>
          )}
        </div>
      )}

      {statusMessage && (
        <div className="mx-auto my-4 max-w-md rounded border border-green-200 bg-green-50 p-3 text-center text-sm text-green-700">
          {statusMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mx-auto my-4 flex max-w-md flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm"
        />
        <input
          type="number"
          name="age"
          placeholder="Age (18-50)"
          value={formData.age}
          onChange={handleChange}
          min="18"
          max="50"
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={submitting}
            className="rounded bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
          >
            {submitting
              ? "Saving..."
              : editId
              ? "Update Student"
              : "Add Student"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={handleCancel}
              className="rounded border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2 className="mb-3 mt-6 text-base font-medium text-gray-900">
        Student List
      </h2>

      {loading ? (
        <p className="text-sm text-gray-500">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="text-sm text-gray-500">No students found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 text-left text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="border border-gray-200 px-3 py-2">Name</th>
                <th className="border border-gray-200 px-3 py-2">Email</th>
                <th className="border border-gray-200 px-3 py-2">Department</th>
                <th className="border border-gray-200 px-3 py-2">Age</th>
                {isAdmin && (
                  <th className="border border-gray-200 px-3 py-2">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const id = student._id || student.id;
                return (
                  <tr key={id} className="hover:bg-gray-50">
                    <td className="border border-gray-200 px-3 py-2">{student.name}</td>
                    <td className="border border-gray-200 px-3 py-2">{student.email}</td>
                    <td className="border border-gray-200 px-3 py-2">{student.department}</td>
                    <td className="border border-gray-200 px-3 py-2">{student.age}</td>
                    {isAdmin && (
                      <td className="border border-gray-200 px-3 py-2">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(student)}
                            className="rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(id)}
                            className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Students;

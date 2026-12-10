import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerStudent } from "../services/StudentApi";

function Register() {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const studentData = Object.fromEntries(formData.entries());

    try {
      await registerStudent(studentData);
      form.reset();
      navigate("/login");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="mb-1 text-center text-xl font-semibold text-gray-900">
        Create Account
      </h1>
      <p className="mb-5 text-center text-sm text-gray-500">
        Register to access the student portal
      </p>

      {error && (
        <div role="alert" className="mb-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="name"
          type="text"
          placeholder="Name"
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-900"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-900"
        />
        <input
          name="department"
          type="text"
          placeholder="Department"
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-900"
        />
        <input
          name="age"
          type="number"
          placeholder="Age (18-50)"
          min="18"
          max="50"
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-900"
        />
        <input
          name="password"
          type="password"
          placeholder="Password (min 6 characters)"
          minLength={6}
          required
          className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-900"
        />
        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {submitting ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-gray-900 underline">
          Login
        </Link>
      </p>
    </div>
  );
}

export default Register;

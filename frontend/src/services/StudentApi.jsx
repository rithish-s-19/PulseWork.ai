import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/students`;

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Get all students
export const getStudents = async () => {
  const response = await api.get("/");
  return response.data;
};

// Get single student
export const getStudent = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

// Add a new student
export const addStudent = async (student) => {
  const response = await api.post("/", student);
  return response.data;
};

// Update a student
export const updateStudent = async (id, student) => {
  const response = await api.put(`/${id}`, student);
  return response.data;
};

// Delete a student
export const deleteStudent = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

// Register student
export const registerStudent = async (student) => {
  try {
    const response = await api.post("/register", student);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Cannot register student", { cause: error });
  }
};

// Login student
export const loginStudent = async (data) => {
  try {
    const response = await api.post("/login", data);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Cannot login student", { cause: error });
  }
};

// Check current session (returns { authenticated, student } without 401)
export const getSession = async () => {
  const response = await api.get("/session");
  return response.data;
};

// Get student profile
export const getProfile = async () => {
  const response = await api.get("/profile");
  return response.data;
};

// Logout student
export const logoutStudent = async () => {
  const response = await api.post("/logout");
  return response.data;
};








import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ErrorBoundary from "./components/ErrorBoundary";
import DashBoard from "./pages/DashBoard";
import Students from "./components/Students";
import Settings from "./components/Settings";
import About from "./components/About";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { getSession, logoutStudent } from "./services/StudentApi";
import socket from "./services/socket";

const App = () => {
  // undefined = checking session, null = logged out, object = logged in
  const [user, setUser] = useState(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await getSession();
        if (active) {
          setUser(data.authenticated ? data.student : null);
        }
      } catch {
        if (active) {
          setUser(null);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutStudent();
    } catch {
      // ignore logout network errors
    } finally {
      socket.disconnect();
      setUser(null);
      navigate("/login");
    }
  };

  if (user === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 text-sm text-gray-500">
        Loading...
      </div>
    );
  }

  // Public auth-only view when not logged in
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <Routes>
          <Route path="/" element={<Login onLoginSuccess={setUser} />} />
          <Route path="/login" element={<Login onLoginSuccess={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    );
  }

  // Authenticated application view
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-6 px-4 py-8 md:flex-row md:items-start md:justify-center">
        <Sidebar />

        <main className="w-full min-w-0 flex-1">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashBoard />} />
              <Route path="/students" element={<Students user={user} />} />
              <Route path="/about" element={<About />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/login" element={<Navigate to="/dashboard" replace />} />
              <Route path="/register" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

export default App;

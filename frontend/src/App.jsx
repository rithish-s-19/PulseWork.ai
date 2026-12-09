import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import DashBoard from './pages/DashBoard'
import Students from './components/Students'
import Settings from './components/Settings'
import About from './components/About'
import { Link, Route, Routes } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Crash from './pages/Crash'
import Register from './pages/Register'
import Login from './pages/Login'

const App = () => {
  const [students, setStudents] = useState([])

  const addStudent = (student) => {
    setStudents((currentStudents) => [...currentStudents, student])
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-left text-slate-800">
      <Navbar />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 md:flex-row md:items-start">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <Routes>
            <Route
              path="/"
              element={<DashBoard students={students} addStudent={addStudent} />}
            />
            <Route path="/students" element={<Students students={students} />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/crash"
              element={
                <ErrorBoundary>
                  <Crash />
                </ErrorBoundary>
              }
            />
            <Route
              path="*"
              element={
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h1 className="text-lg font-semibold text-slate-800">
                    Page not found
                  </h1>
                  <p className="mt-2 text-sm text-slate-600">
                    The page you requested does not exist.
                  </p>
                  <Link
                    className="mt-4 inline-block text-sm font-medium text-indigo-700 hover:underline"
                    to="/"
                  >
                    Return to dashboard
                  </Link>
                </section>
              }
            />
           <Route path='/register' element={<Register/>}/>
           <Route path="/login" element={<Login/>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
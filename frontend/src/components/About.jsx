import React from 'react'

const About = () => {
  return (
    <section className="m-4 max-w-3xl rounded-xl border border-gray-200 bg-white p-8 text-left shadow-sm">
      <h2 className="mb-3 text-2xl font-bold text-gray-800">
        About the Student Management System
      </h2>

      <p className="mb-6 text-gray-600">
        This application helps manage basic student information in one simple
        place. It is built to keep student records easy to view and organize.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-gray-100 p-4">
          <h3 className="mb-1 text-lg font-semibold text-gray-800">Simple</h3>
          <p className="text-sm text-gray-600">
            Add and view student details quickly.
          </p>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          <h3 className="mb-1 text-lg font-semibold text-gray-800">Organized</h3>
          <p className="text-sm text-gray-600">
            Keep student names, courses, and records together.
          </p>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          <h3 className="mb-1 text-lg font-semibold text-gray-800">Easy to Use</h3>
          <p className="text-sm text-gray-600">
            Navigate the dashboard and view information with ease.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
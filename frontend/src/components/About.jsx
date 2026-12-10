const About = () => {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-6 text-left">
      <h1 className="mb-2 text-lg font-semibold text-gray-900">
        About Student Management
      </h1>
      <p className="mb-4 text-sm text-gray-600">
        A simple app to add, view, update, and remove student records in one place.
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded border border-gray-200 p-4">
          <h2 className="text-sm font-semibold text-gray-900">Simple</h2>
          <p className="mt-1 text-sm text-gray-600">
            Add and view student details quickly.
          </p>
        </div>
        <div className="rounded border border-gray-200 p-4">
          <h2 className="text-sm font-semibold text-gray-900">Organized</h2>
          <p className="mt-1 text-sm text-gray-600">
            Keep student names, departments, and ages together.
          </p>
        </div>
        <div className="rounded border border-gray-200 p-4">
          <h2 className="text-sm font-semibold text-gray-900">Easy to Use</h2>
          <p className="mt-1 text-sm text-gray-600">
            Clean pages that work on desktop and mobile.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

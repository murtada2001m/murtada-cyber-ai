export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl mb-8">
        📚 Cyber Security Courses
      </h1>

      <div className="space-y-4">

        <div className="bg-gray-800 p-5 rounded-lg">
          Linux Basics
        </div>

        <div className="bg-gray-800 p-5 rounded-lg">
          Networking Fundamentals
        </div>

        <div className="bg-gray-800 p-5 rounded-lg">
          Ethical Hacking Basics
        </div>

      </div>
    </main>
  );
}
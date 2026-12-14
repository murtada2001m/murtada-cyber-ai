export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Murtada Cyber AI 🔐
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <a
          href="/linux"
          className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition"
        >
          <h2 className="text-2xl font-bold mb-2">🐧 Linux Lab</h2>
          <p>تعلم وتنفيذ أوامر لينكس</p>
        </a>

        <a
          href="/network"
          className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition"
        >
          <h2 className="text-2xl font-bold mb-2">🌐 Network Lab</h2>
          <p>دروس ومختبرات الشبكات</p>
        </a>

        <a
          href="/quiz"
          className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition"
        >
          <h2 className="text-2xl font-bold mb-2">📝 Quizzes</h2>
          <p>اختبارات الأمن السيبراني</p>
        </a>

      </div>
    </main>
  );
}
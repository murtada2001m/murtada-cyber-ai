export default function ProgressPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-8">
          📈 تقدم الطالب
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-gray-900 p-6 rounded-xl border border-cyan-600">
            <h2 className="text-xl font-bold text-cyan-400">
              ⭐ XP
            </h2>

            <p className="text-4xl mt-4">
              90
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-green-600">
            <h2 className="text-xl font-bold text-green-400">
              🏅 المستوى
            </h2>

            <p className="text-2xl mt-4">
              خبير Linux
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600">
            <h2 className="text-xl font-bold text-yellow-400">
              🏆 الشهادات
            </h2>

            <p className="text-4xl mt-4">
              1
            </p>
          </div>

        </div>

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 mb-6">

          <h2 className="text-2xl font-bold mb-4">
            🐧 Linux Lab
          </h2>

          <p className="mb-2">
            آخر نتيجة اختبار: 18 / 20
          </p>

          <p className="mb-4">
            نسبة النجاح: 90%
          </p>

          <div className="w-full bg-gray-700 rounded-full h-5 overflow-hidden">
            <div
              className="bg-green-500 h-5"
              style={{
                width: "90%"
              }}
            />
          </div>

        </div>

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">

          <h2 className="text-2xl font-bold mb-4">
            🎓 الشهادات المكتسبة
          </h2>

          <div className="bg-yellow-500/10 border border-yellow-600 p-4 rounded-lg">
            🏆 Linux Basics Certificate
          </div>

        </div>

      </div>
    </main>
  );
}
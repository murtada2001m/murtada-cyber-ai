import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">

      <div className="container mx-auto px-6 py-10">

        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-bold">
              🎓 Murtada Cyber AI
            </h1>

            <p className="text-gray-400 mt-2">
              مساعد ذكاء اصطناعي لطلاب الأمن السيبراني
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/login"
              className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              🔐 تسجيل الدخول
            </Link>

            <Link
              href="/register"
              className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700"
            >
              👤 تسجيل
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          <Link href="/chat">
            <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition">
              <h2 className="text-2xl mb-2">
                🤖 مساعد الذكاء الاصطناعي
              </h2>

              <p className="text-gray-400">
                اسأل عن الأمن السيبراني والبرمجة ولينكس
              </p>
            </div>
          </Link>

          <Link href="/lecture-analyzer">
            <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition">
              <h2 className="text-2xl mb-2">
                📚 محلل المحاضرات
              </h2>

              <p className="text-gray-400">
                تحليل ملفات PDF والملفات الدراسية
              </p>
            </div>
          </Link>

          <Link href="/quiz-generator">
            <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition">
              <h2 className="text-2xl mb-2">
                📝 مولد أسئلة الاختيار المتعدد
              </h2>

              <p className="text-gray-400">
                إنشاء أسئلة MCQ تلقائياً
              </p>
            </div>
          </Link>

          <Link href="/linux">
            <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition">
              <h2 className="text-2xl mb-2">
                🐧 مختبر لينكس
              </h2>

              <p className="text-gray-400">
                تعلم أوامر Ubuntu و Linux
              </p>
            </div>
          </Link>

          <Link href="/cyber-lab">
            <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition">
              <h2 className="text-2xl mb-2">
                🔒 مختبر الأمن السيبراني
              </h2>

              <p className="text-gray-400">
                تحديات ودروس الأمن السيبراني
              </p>
            </div>
          </Link>

          <Link href="/progress">
            <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition">
              <h2 className="text-2xl mb-2">
                📈 تقدم الطالب
              </h2>

              <p className="text-gray-400">
                متابعة الإنجازات والدروس المكتملة
              </p>
            </div>
          </Link>

          <Link href="/certificates">
            <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition">
              <h2 className="text-2xl mb-2">
                🏆 الشهادات
              </h2>

              <p className="text-gray-400">
                عرض الشهادات والإنجازات
              </p>
            </div>
          </Link>

        </div>

      </div>
    </main>
  );
}
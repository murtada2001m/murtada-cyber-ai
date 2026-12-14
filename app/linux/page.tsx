"use client";

import { useState, useEffect } from "react";

const lessons = [
  {
    id: 1,
    title: "pwd",
    description: "يعرض المسار الحالي الذي تعمل بداخله.",
    example: "pwd\n/home/student",
    answer: "pwd",
  },
  {
    id: 2,
    title: "ls",
    description: "يعرض الملفات والمجلدات داخل المجلد الحالي.",
    example: "ls\nDocuments Downloads Desktop",
    answer: "ls",
  },
  {
    id: 3,
    title: "cd",
    description: "التنقل بين المجلدات.",
    example: "cd Documents",
    answer: "cd",
  },
  {
    id: 4,
    title: "mkdir",
    description: "إنشاء مجلد جديد.",
    example: "mkdir cyberlab",
    answer: "mkdir",
  },
  {
    id: 5,
    title: "touch",
    description: "إنشاء ملف فارغ.",
    example: "touch notes.txt",
    answer: "touch",
  },
  {
    id: 6,
    title: "cat",
    description: "عرض محتوى ملف.",
    example: "cat notes.txt",
    answer: "cat",
  },
  {
    id: 7,
    title: "grep",
    description: "البحث داخل الملفات.",
    example: "grep admin users.txt",
    answer: "grep",
  },
  {
    id: 8,
    title: "find",
    description: "البحث عن الملفات.",
    example: "find . -name notes.txt",
    answer: "find",
  },
  {
    id: 9,
    title: "cp",
    description: "نسخ الملفات.",
    example: "cp file.txt backup.txt",
    answer: "cp",
  },
  {
    id: 10,
    title: "mv",
    description: "نقل الملفات.",
    example: "mv file.txt Documents/",
    answer: "mv",
  },
  {
    id: 11,
    title: "rm",
    description: "حذف الملفات.",
    example: "rm file.txt",
    answer: "rm",
  },
  {
    id: 12,
    title: "chmod",
    description: "تغيير الصلاحيات.",
    example: "chmod 755 script.sh",
    answer: "chmod",
  },
  {
    id: 13,
    title: "chown",
    description: "تغيير مالك الملف.",
    example: "chown student file.txt",
    answer: "chown",
  },
  {
    id: 14,
    title: "ps",
    description: "عرض العمليات النشطة.",
    example: "ps",
    answer: "ps",
  },
  {
    id: 15,
    title: "top",
    description: "مراقبة استهلاك النظام.",
    example: "top",
    answer: "top",
  },
  {
    id: 16,
    title: "kill",
    description: "إنهاء عملية.",
    example: "kill 1234",
    answer: "kill",
  },
  {
    id: 17,
    title: "ping",
    description: "اختبار الاتصال.",
    example: "ping google.com",
    answer: "ping",
  },
  {
    id: 18,
    title: "ip",
    description: "عرض معلومات الشبكة.",
    example: "ip a",
    answer: "ip",
  },
  {
    id: 19,
    title: "netstat",
    description: "عرض الاتصالات المفتوحة.",
    example: "netstat -an",
    answer: "netstat",
  },
  {
    id: 20,
    title: "sudo",
    description: "تشغيل الأوامر بصلاحيات المدير.",
    example: "sudo apt update",
    answer: "sudo",
  },
];
export default function LinuxPage() {
  const [quizQuestions, setQuizQuestions] = useState(lessons);

  const [answers, setAnswers] = useState<string[]>(
    Array(lessons.length).fill("")
  );

  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const shuffled = [...lessons];

    shuffled.sort(() => Math.random() - 0.5);

    setQuizQuestions(shuffled);
  }, []);

  const submitQuiz = () => {
    let result = 0;

    quizQuestions.forEach((lesson, index) => {
      if (
        answers[index].trim().toLowerCase() ===
        lesson.answer.toLowerCase()
      ) {
        result++;
      }
    });

    setScore(result);
  };

  const resetQuiz = () => {
    setAnswers(
      Array(lessons.length).fill("")
    );

    setScore(null);

    const shuffled = [...lessons];

    shuffled.sort(() => Math.random() - 0.5);

    setQuizQuestions(shuffled);

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          🐧 Linux Lab
        </h1>

        <p className="text-center text-gray-400 mb-10">
          تعلم أوامر لينكس الأساسية ثم اختبر نفسك في نهاية الدروس
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-lg hover:border-green-500 transition"
            >
              <h2 className="text-xl font-bold text-green-400 mb-3">
                Lesson {lesson.id} - {lesson.title}
              </h2>

              <p className="text-gray-300 mb-4">
                {lesson.description}
              </p>

              <pre className="bg-black text-green-400 rounded-lg p-4 overflow-x-auto">
                {lesson.example}
              </pre>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-900 border border-green-700 rounded-xl p-6 md:p-8">

          <h2 className="text-3xl font-bold text-center mb-8">
            📝 الاختبار النهائي
          </h2>

          <div className="space-y-5">
                        {quizQuestions.map((lesson, index) => (
              <div
                key={lesson.id}
                className="bg-gray-800 rounded-lg p-4"
              >
                <label className="block mb-3 font-semibold">
                  السؤال {index + 1}: ما اسم الأمر الخاص بـ
                  {" "}
                  "{lesson.description}" ؟
                </label>

                <input
                  type="text"
                  value={answers[index]}
                  onChange={(e) => {
                    const updated = [...answers];
                    updated[index] = e.target.value;
                    setAnswers(updated);
                  }}
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-green-500"
                  placeholder="اكتب الأمر هنا"
                />
              </div>
            ))}

          </div>

          <button
            onClick={submitQuiz}
            className="w-full mt-8 bg-green-600 hover:bg-green-700 p-4 rounded-lg font-bold text-lg transition"
          >
            🎯 إنهاء الاختبار
          </button>

          {score !== null && (
            <div className="mt-8 text-center">

              <h3 className="text-4xl font-bold text-yellow-400">
                النتيجة: {score} / 20
              </h3>

              <div className="w-full bg-gray-700 rounded-full h-5 mt-6 overflow-hidden">
                <div
                  className="bg-green-500 h-5 transition-all duration-700"
                  style={{
                    width: `${(score / 20) * 100}%`,
                  }}
                />
              </div>

              <p className="mt-4 text-xl">
                نسبة النجاح: {Math.round((score / 20) * 100)}%
              </p>

              <p className="mt-3 text-cyan-400 text-2xl font-bold">
                 ⭐ XP المكتسب: {score * 5}
              </p>
              <p className="mt-2 text-green-400 font-bold">
                🏅 المستوى:
               {score >= 18
               ? " خبير Linux"
               : score >= 15
                ? " متقدم"
                : score >= 10
                ? " متوسط"
               : " مبتدئ"}
              </p>
              
              <p className="mt-3 text-gray-300">
                {score >= 15
                  ? "🏆 ممتاز! اجتزت الاختبار بنجاح."
                  : "📚 تحتاج إلى مراجعة الدروس ثم إعادة الاختبار."}
              </p>

              <button
                onClick={resetQuiz}
                className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition"
              >
                🔄 إعادة الاختبار
              </button>

            </div>
          )}

        </div>
      </div>
    </main>
  );
}
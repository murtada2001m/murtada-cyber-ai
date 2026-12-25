"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

type ChatResponse = {
  reply?: string;
  error?: string;
};

export default function ChatClient() {
  const nextId = useRef(2);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "أهلًا بك في Murtada Cyber AI! 🤖 اسألني عن الأمن السيبراني أو لينكس أو الشبكات أو البرمجة.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    if (question.length > 2000) {
      setError("السؤال طويل جدًا. الحد الأقصى 2000 حرف.");
      return;
    }

    setLoading(true);
    setError("");
    setInput("");

    setMessages((previous) => [
      ...previous,
      {
        id: nextId.current++,
        role: "user",
        content: question,
      },
    ]);

    try {
      const response = await fetch("/api/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    message: question,
    history: messages
      .filter((msg) => msg.id !== 1)
      .slice(-10)
      .map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
  }),
});

      const data = (await response.json()) as ChatResponse;

      if (!response.ok) {
        throw new Error(
          data.error || "تعذر الاتصال بالذكاء الاصطناعي."
        );
      }

      if (!data.reply || !data.reply.trim()) {
        throw new Error("لم يتم استلام إجابة من المساعد.");
      }

      setMessages((previous) => [
        ...previous,
        {
          id: nextId.current++,
          role: "assistant",
          content: data.reply!,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "حدث خطأ أثناء إرسال السؤال."
      );
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([
      {
        id: nextId.current++,
        role: "assistant",
        content: "أهلًا بك! بدأت محادثة جديدة. 🤖",
      },
    ]);

    setInput("");
    setError("");
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-white p-4 md:p-8"
    >
      <div className="max-w-4xl mx-auto">

        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-cyan-400">
              🤖 Murtada Cyber AI
            </h1>

            <p className="text-gray-400 mt-2">
              مساعدك الذكي لتعلم الأمن السيبراني
            </p>
          </div>

          <Link
            href="/"
            className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-xl"
          >
            🏠 الرئيسية
          </Link>
        </header>

        <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">

          <div className="p-4 border-b border-slate-800 flex justify-between items-center gap-3">
            <div>
              <h2 className="font-semibold text-lg">
                💬 مساعد الأمن السيبراني
              </h2>

              <p className="text-xs text-green-400 mt-1">
                Cloudflare Workers AI
              </p>
            </div>

            <button
              type="button"
              onClick={clearChat}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-4 py-2 rounded-lg text-sm"
            >
              🗑️ مسح
            </button>
          </div>

          <div
            className="h-[450px] overflow-y-auto p-4 md:p-6 space-y-5"
            aria-label="رسائل المحادثة"
            aria-live="polite"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user"
                    ? "justify-start"
                    : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-5 py-4 whitespace-pre-wrap break-words ${
                    message.role === "user"
                      ? "bg-blue-600"
                      : "bg-slate-800"
                  }`}
                >
                  <p className="text-xs opacity-70 mb-2">
                    {message.role === "user"
                      ? "👤 أنت"
                      : "🤖 المساعد"}
                  </p>

                  <p className="leading-7">
                    {message.content}
                  </p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="text-cyan-400 animate-pulse">
                🤖 المساعد يكتب الإجابة...
              </div>
            )}
          </div>

          <form
            onSubmit={sendMessage}
            className="border-t border-slate-800 p-4"
          >
            <label
              htmlFor="chat-input"
              className="block text-sm text-gray-400 mb-2"
            >
              اكتب سؤالك هنا
            </label>

            <div className="flex gap-3">

              <input
                id="chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="مثلاً: ما هو الأمن السيبراني؟"
                maxLength={2000}
                disabled={loading}
                className="flex-1 min-w-0 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold"
              >
                {loading ? "⏳" : "إرسال 🚀"}
              </button>

            </div>

            {error && (
              <p
                role="alert"
                className="text-red-400 text-sm mt-3"
              >
                ⚠️ {error}
              </p>
            )}
          </form>

        </section>

        <p className="text-center text-gray-500 text-sm mt-6">
          🎓 Murtada Cyber AI | مساعد الطلاب للأمن السيبراني
        </p>

      </div>
    </main>
  );
}
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "../../lib/session";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "يرجى تسجيل الدخول أولاً." },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);
    const message = body?.message;
    const rawHistory = Array.isArray(body?.history)
  ? body.history
  : [];

const history = rawHistory
  .filter(
    (item: unknown): item is {
      role: "user" | "assistant";
      content: string;
    } => {
      if (typeof item !== "object" || item === null) {
        return false;
      }

      const entry = item as Record<string, unknown>;

      return (
        (entry.role === "user" ||
          entry.role === "assistant") &&
        typeof entry.content === "string" &&
        entry.content.trim().length > 0 &&
        entry.content.length <= 2000
      );
    }
  )
  .slice(-10);

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return NextResponse.json(
        { error: "يرجى إدخال سؤال صحيح." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "مفتاح Gemini غير موجود." },
        { status: 503 }
      );
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text:
                  "أنت Murtada Cyber AI، مساعد تعليمي متخصص بالأمن السيبراني. " +
                  "أجب بالعربية الواضحة وبأسلوب مناسب للطلاب. " +
                  "اشرح المفاهيم بدقة وباختصار. " +
                  "لا تكرر الجمل ولا تخلط اللغات دون حاجة. " +
                  "إذا لم تعرف الإجابة، قل ذلك بوضوح.",
              },
            ],
          },
          contents: [
  ...history.map((item: any) => ({
    role: item.role === "assistant" ? "model" : "user",
    parts: [{ text: item.content }],
  })),
  {
    role: "user",
    parts: [{ text: message.trim() }],
  },
],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 600,
          },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(30000),
      }
    );

    if (!response.ok) {
      const errorDetails = await response.text();
console.error("Gemini API error:", response.status, errorDetails);
      return NextResponse.json(
        {
          error:
            response.status === 429
              ? "وصلت إلى حد الاستخدام المجاني لـ Gemini."
              : `تعذر الاتصال بـ Gemini. رمز الخطأ: ${response.status}`,
        },
        { status: 502 }
      );
    }

    const data = await response.json();

    const reply = data.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return NextResponse.json(
        { error: "لم يتم استلام إجابة من Gemini." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
  console.error(
    "Gemini request failed:",
    error instanceof Error ? error.name : "Unknown error"
  );

    return NextResponse.json(
      { error: "حدث خطأ أثناء معالجة السؤال." },
      { status: 500 }
    );
  }
}
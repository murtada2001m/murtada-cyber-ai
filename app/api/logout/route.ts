import { NextResponse } from "next/server";
import { deleteSession } from "../../lib/session";

export async function POST() {
  try {
    await deleteSession();

    return NextResponse.json(
      { message: "تم تسجيل الخروج بنجاح." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء تسجيل الخروج." },
      { status: 500 }
    );
  }
}
import { redirect } from "next/navigation";
import { getSession } from "../lib/session";
import ChatClient from "./ChatClient";

export const instant = false;

export default async function ChatPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return <ChatClient />;
}
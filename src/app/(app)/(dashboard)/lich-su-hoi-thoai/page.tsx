import { Suspense } from "react";
import ChatHistory from "./chat-history";

export const metadata = {
  title: "Lịch sử hội thoại",
};

export default function Page() {
  return (
    <Suspense>
      <ChatHistory />
    </Suspense>
  );
}

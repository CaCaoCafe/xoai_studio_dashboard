import { redirect, RedirectType } from "next/navigation";

export const metadata = {
  title: "Giám sát Agent (Đã ngừng)",
};

export default function Page() {
  redirect("/quan-ly-lich-su", RedirectType.replace);
}

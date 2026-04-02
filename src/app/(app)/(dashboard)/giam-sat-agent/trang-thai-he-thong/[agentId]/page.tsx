import { redirect, RedirectType } from "next/navigation";

export const metadata = {
  title: "Chi tiết agent (Đã ngừng)",
};

export default function Page() {
  redirect("/quan-ly-lich-su", RedirectType.replace);
}

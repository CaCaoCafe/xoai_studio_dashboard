import { redirect, RedirectType } from "next/navigation";

export const metadata = {
  title: "Trạng thái hệ thống (Đã ngừng)",
};

export default function Page() {
  redirect("/quan-ly-lich-su", RedirectType.replace);
}

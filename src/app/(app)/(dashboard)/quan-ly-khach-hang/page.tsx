import { redirect, RedirectType } from "next/navigation";

export const metadata = {
  title: "Quản lý nhóm khách hàng (Đã ngừng)",
};

export default function Page() {
  redirect("/quan-ly-lich-su", RedirectType.replace);
}

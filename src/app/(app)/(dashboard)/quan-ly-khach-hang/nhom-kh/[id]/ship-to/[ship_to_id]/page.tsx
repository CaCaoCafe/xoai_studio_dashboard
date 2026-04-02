import { redirect, RedirectType } from "next/navigation";

export const metadata = {
  title: "Sản phẩm đã mua (Đã ngừng)",
};

export default function Page() {
  redirect("/quan-ly-lich-su", RedirectType.replace);
}

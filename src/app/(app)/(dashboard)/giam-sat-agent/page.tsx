import { redirect, RedirectType } from "next/navigation";

export const metadata = {
  title: "Giam sat Agent",
};

export default function Page() {
  redirect("/giam-sat-agent/trang-thai-he-thong", RedirectType.replace);
}

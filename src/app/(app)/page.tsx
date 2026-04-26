// import Home from "@/components/home";
import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect("/quan-ly-lich-su", RedirectType.replace);
  // return <Home />;
}

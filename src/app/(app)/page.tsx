// import Home from "@/components/home";
import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  //temporary redirect to order management page
  redirect("/tong-quan", RedirectType.replace);
  // return <Home />;
}

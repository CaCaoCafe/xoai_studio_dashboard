import { redirect } from "next/navigation";

export const offices_data = [
  { title: "Quản lý Ban TGD", id: "ban-tgd" },
  { title: "Quản lý Phòng KD - MKT", id: "phong-kd-mkt" },
  { title: "Quản lý Phòng KT TC", id: "phong-kt-tc" },
  { title: "Quản lý Phòng HCNS", id: "phong-hcns" },
  { title: "Quản lý Phòng DHDA", id: "phong-dhda" },
  { title: "Quản lý Phòng Kỹ Thuật", id: "phong-ky-thuat" },
  { title: "Quản lý Phòng CTCU", id: "phong-ctcu" },
  { title: "Quản lý Phòng MEP", id: "phong-mep" },
];

export async function GET() {
  redirect(`/quan-ly-van-phong/van-phong/${offices_data[0].id}`);
}

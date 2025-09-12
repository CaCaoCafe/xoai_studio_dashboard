"use client";

import { NotebookCard } from "./notebook-card";

export const shared_items = [
  {
    user: {
      name: "Nguyễn Thế Vinh",
      position: "Phòng Tư pháp",
    },
    title: "Quyền Hành Pháp 2025",
    description: "Các văn bản về Quyền Hành Pháp cho các cơ quan nhà nước 2025",
  },
  {
    user: {
      name: "Trần Văn Tuấn",
      position: "Phòng Tư pháp",
    },
    title: "Văn bản Pháp Luật 2025",
    description:
      "Hệ thống văn bản pháp luật 2025 dành cho cán bộ nhân viên tỉnh Thanh Hóa",
  },
  {
    user: {
      name: "Nguyễn Thu Hương",
      position: "Phòng Tư pháp",
    },
    title: "Nông thôn Mới",
    description: "Tổng hợp các văn bản về xây dựng Nông Thôn Mới 2025",
  },
  {
    user: {
      name: "Đoàn Văn Thế",
      position: "Phòng Tư pháp",
    },
    title: "Văn đề về chuyển đổi số",
    description: "Hệ thống văn bản Pháp Luật về chuyển đổi số cho cả nước 2025",
  },
  {
    user: {
      name: "Trần Văn An",
      position: "Phòng Nội vụ",
    },
    title: "Tổng hợp các Nghị Định mới 2025",
    description:
      "Hệ thống văn bản pháp luật 2024 dành cho cán bộ nhân viên tỉnh Thanh Hóa",
  },
  {
    user: {
      name: "Nguyễn Thế Vinh",
      position: "Hành Chính và Nhân Sự",
    },
    title: "Các thay đổi về Luật và Nghị Định",
    description: "Tổng hợp các sửa đổi về Luật và Nghị Định 2024 - 2025",
  },
  {
    user: {
      name: "Nguyễn Thế Anh",
      position: "Hành Chính và Nhân Sự",
    },
    title: "Luật Pháp và Hành Pháp trong tổ tung hình sự năm 2025",
    description:
      "Hệ thống văn bản Pháp Luật 2025 cho Hành Pháp về tổ tung hình sự",
  },
  {
    user: {
      name: "Nguyễn Văn Tiến",
      position: "Hành Chính và Nhân Sự",
    },
    title: "Nghị Định 168 trong giao thông",
    description: "Tổng hợp các văn bản của Nghị Định 168",
  },
  {
    user: {
      name: "Lê Thu Hương",
      position: "Phòng Nội vụ",
    },
    title: "Về văn đề sát nhập tỉnh 2025",
    description:
      "Hệ thống văn bản pháp luật 2025 về việc sát nhập các tỉnh thành",
  },
  {
    user: {
      name: "Lê Thị Dinh",
      position: "Phòng Nội vụ",
    },
    title: "Sửa đổi Luật và và Nghị Định 2025",
    description:
      "Hệ thống văn bản pháp luật 2024 dành cho cán bộ nhân viên tỉnh Thanh Hóa",
  },
  {
    user: {
      name: "Nguyễn Thị Thu Thảo",
      position: "Phòng Nội vụ",
    },
    title: "Sát nhập tỉnh và văn đề về Nhân Sự",
    description:
      "Hệ thống văn bản pháp luật 2024 dành cho cán bộ nhân viên tỉnh Thanh Hóa",
  },
  {
    user: {
      name: "Nguyễn Thị Hương",
      position: "Phòng Nội vụ",
    },
    title: "Văn bản Pháp Luật 2025",
    description:
      "Hệ thống văn bản pháp luật 2024 dành cho cán bộ nhân viên tỉnh Thanh Hóa",
  },
];

export function SharedWithMe() {
  return (
    <>
      <h2 className="text-2xl place-self-start">Chia sẻ với tôi</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
        {shared_items.map((item, index) => (
          <NotebookCard
            key={index}
            user={item.user}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </>
  );
}

"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { activityLogs } from "@/lib/mock_data/mock_agent_logs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowDown, ChevronDown, ChevronLeft } from "lucide-react";
import Link from "next/link";

interface LogDetailProps {
  id: string;
}

export default function LogDetail({ id }: LogDetailProps) {
  const log = activityLogs.find((log) => log.id.replace("#", "") === id);
  return (
    <>
      <div className="rounded-xl bg-background p-2">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-lg" asChild>
            <Link href=".">
              <ChevronLeft className="size-6" />
            </Link>
          </Button>
          <span className="text-[22px]">{id}</span>
        </div>

        <div className="px-2 flex gap-4 mt-2 items-start">
          <Avatar className="rounded-none size-[68px]">
            <AvatarImage src="/images/user-avt.svg" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <div className="w-full flex flex-wrap items-center gap-1">
                <span className="text-muted-foreground">Tên khách hàng:</span>
                <span>{log?.customerName}</span>
              </div>

              <div className="w-full flex flex-wrap items-center gap-1">
                <span className="text-muted-foreground">Nhóm Zalo:</span>
                <span>{log?.zaloGroup}</span>
              </div>

              <div className="w-full flex flex-wrap items-center gap-1">
                <span className="text-muted-foreground">Agent thực hiện:</span>
                <span>agent@gmail.com</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="w-full flex flex-wrap items-center gap-1">
                <span className="text-muted-foreground">Mã đơn hàng:</span>
                <span>{log?.orderId}</span>
              </div>

              <div className="w-full flex flex-wrap items-center gap-1">
                <span className="text-muted-foreground">Ngày tạo:</span>
                <span>{log?.date}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full px-2">
          <Separator className="mt-4" />
        </div>

        <div className="mt-4 pt-0 p-2 w-full flex flex-col lg:flex-row gap-2">
          <div className="flex flex-col gap-2 flex-1">
            <span className="font-medium">Nội dung yêu cầu</span>
            <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
              {log?.requestContent}
            </span>
          </div>

          <div className="flex items-center justify-center p-4 lg:p-6">
            <ArrowDown className="size-8 lg:-rotate-90" />
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <span className="font-medium">Nội dung phản hồi</span>
            <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
              {log?.responseContent}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-background p-4">
        <span className="text-[22px]">Các bước thực hiện:</span>

        <Accordion
          type="multiple"
          className="w-full mt-2 grid grid-cols-1 gap-3"
        >
          <AccordionItem value="item-1" className="border-none!">
            <AccordionTrigger
              icon={<ChevronDown className="size-4" />}
              className="border border-foreground rounded-md px-4 text-base"
            >
              Bước 1: Phân tích ý định
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-base items-center pt-3! pb-0!">
              <div className="w-full max-w-[670px] flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Nội dung yêu cầu</p>
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    {log?.requestContent}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Bóc tách ý định</p>
                  <p>
                    <span className="font-medium">Bóc tách: </span>
                    {log?.requestContent
                      .replace(/^"|"$/g, "")
                      .split(" ")
                      .map((word) => `"${word}"`)
                      .join(", ")}
                  </p>
                  <p>
                    <span className="font-medium">Nhận diện ngôn ngữ: </span>
                    Input có chứa các từ khóa....
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Ngữ cảnh hội thoại</p>
                  <div className="flex flex-col gap-2 bg-[#0000000D] px-3 py-4 rounded-md border">
                    <span>
                      14:02 <strong>Anh Thắng:</strong> “Cho anh đặt 20 thùng mỳ
                      tôm”
                    </span>

                    <span>
                      14:02 <strong>AGENT:</strong> “Dạ vâng anh ơi, anh cho em
                      xin địa chỉ giao hàng và ngày mong muốn nhận hàng để em xử
                      lý đơn ạ.”
                    </span>

                    <span>
                      14:04 <strong>Anh Thắng:</strong> “Thêm 5 thùng nữa nha”
                    </span>
                  </div>

                  <p>
                    <span className="font-medium">Nhận diện ngôn ngữ: </span>
                    Theo ngữ cảnh hội thoại có chứa các từ khóa....
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Phân tích ý định</p>
                  <div className="flex flex-col gap-2">
                    <p className="font-medium">Phân tích</p>
                  </div>

                  <ul className="list-disc pl-6">
                    <li>
                      Có các từ khóa “cho” + “đặt” + “20 thùng” trước đó → Order
                      đã được tạo
                    </li>
                    <li>
                      Có các từ khóa “thêm” + “5 thùng” + “nữa” ngay sau khi
                      order được tạo → Update Order trước đó
                    </li>
                  </ul>

                  <span className="bg-sidebar-accent py-1 px-2">
                    ⇒ intent = “{log?.orderId}”
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Kết quả chưa xử lý</p>
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    Cho anh dặt 25 thùng mỳ tôm
                  </span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <Separator />

          <AccordionItem value="item-2" className="border-none!">
            <AccordionTrigger
              icon={<ChevronDown className="size-4" />}
              className="border border-foreground rounded-md px-4 text-base"
            >
              Bước 2: Phân tích thông tin
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-base items-center pt-3! pb-0!">
              <div className="w-full max-w-[670px] flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Nội dung yêu cầu</p>
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    Cho anh dặt 25 thùng mỳ tôm
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Bóc tách thông tin</p>
                  <p>
                    <span className="font-medium">Bóc tách: </span>
                    {log?.requestContent
                      .replace(/^"|"$/g, "")
                      .split(" ")
                      .map((word) => `"${word}"`)
                      .join(", ")}
                  </p>
                  <p>
                    <span className="font-medium">Nhận diện ngôn ngữ: </span>
                    Input có chứa các từ khóa....
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">
                    Phân tích thông tin
                  </p>
                  <p className="font-medium">Ý định: “UPDATE_ORDER”</p>
                  <p className="font-medium">
                    Phân tích: So sánh thông tin bóc tách với 4 điều kiện cần
                    thiết cho 1 order
                  </p>

                  <ul className="list-disc pl-6">
                    <li>Tên sản phẩm (item): “mỳ tôm”</li>
                    <li>Địa chỉ (location): “-1”</li>
                    <li>Ngày giao (delivery_date): “-1”</li>
                    <li>Số lượng (quantity): “25”</li>
                    <li>Đơn vị (unit): “thùng”</li>
                  </ul>

                  <span className="bg-sidebar-accent py-1 px-2">
                    ⇒ Thiếu thông tin về “location”, “delivery_date”
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Kết quả chưa xử lý</p>
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    “item”: mỳ tôm, “location”: -1, “delivery_date”: -1,
                    “quantity”: 25, “unit”: thùng
                  </span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <Separator />

          <AccordionItem value="item-3" className="border-none!">
            <AccordionTrigger
              icon={<ChevronDown className="size-4" />}
              className="border border-foreground rounded-md px-4 text-base"
            >
              Bước 3: Kiểm tra kho
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-base items-center pt-3! pb-0!">
              <div className="w-full max-w-[670px] flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Nội dung yêu cầu</p>
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    “item”: mỳ tôm, “location”: -1, “delivery_date”: -1,
                    “quantity”: 25, “unit”: thùng
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Kiểm tra kho</p>

                  <p className="font-medium">Kiểm tra: Kho Láng Hạ</p>

                  <ul className="list-disc pl-6">
                    <li>Tên sản phẩm (product_name): Có</li>
                    <li>Số lượng hiện có (current_stock): 20</li>
                  </ul>

                  <p className="font-medium">So sánh với yêu cầu:</p>

                  <ul className="list-disc pl-6">
                    <li>Số lượng trong yêu cầu (requested_quantity): 2</li>
                    <li>
                      Có đủ cho số lượng yêu cầu không (sufficient_stock): Có
                    </li>
                  </ul>

                  <span className="bg-sidebar-accent py-1 px-2">
                    ⇒ Kho đủ cho số lượng yêu cầu
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Kết quả chưa xử lý</p>
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    “bia hà nội” có sẵn 20 sản phẩm. Đủ cho yêu cầu 2.
                  </span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <Separator />

          <AccordionItem value="item-4" className="border-none!">
            <AccordionTrigger
              icon={<ChevronDown className="size-4" />}
              className="border border-foreground rounded-md px-4 text-base"
            >
              Bước 4: Phản hồi
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-base items-center pt-3! pb-0!">
              <div className="w-full max-w-[670px] flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  {/* <p className="font-medium text-primary">Tổng hợp yêu cầu:</p> */}
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    Cho anh đặt 25 thùng mỳ tôm, “item”: mỳ tôm, “location”: -1,
                    “delivery_date”: -1, “quantity”: 25, “unit”: thùng, “bia hà
                    nội” có sẵn 20 sản phẩm. Đủ cho yêu cầu 2.
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Kiểm tra kho</p>

                  <p className="font-medium">Kiểm tra: Kho Láng Hạ</p>

                  <ul className="list-disc pl-6">
                    <li>Khách đặt 25 thùng mỳ tôm.</li>
                    <li>Chưa có ngày giao, địa chỉ giao hàng.</li>
                    <li>Kho có đủ sản phẩm.</li>
                  </ul>

                  {/* <span className="bg-sidebar-accent py-1 px-2">
                    ⇒ Kho đủ cho số lượng yêu cầu
                  </span> */}
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-medium text-primary">Kết quả chưa xử lý</p>
                  <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
                    Anh kiểm tra lại đơn giúp em nhé. Sản phẩm “25 thùng mỳ
                    tôm”.
                    <br />
                    Anh cung cấp thêm giúp em:
                    <br />
                    • Thời gian nhận hàng mong muốn
                    <br />• Địa chỉ nhận hàng: tên người nhận, số điện thoại,
                    địa chỉ đầy đủ
                  </span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </>
  );
}

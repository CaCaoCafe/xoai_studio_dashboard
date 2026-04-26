"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import NghiQuyet from "#/images/nghi-quyet.png";
import ThuNgo_1 from "#/images/thu-ngo-p1.jpg";
import ThuNgo_2 from "#/images/thu-ngo-p2.jpg";

export default function About() {
  return (
    <div className="w-full justify-center items-center py-12 px-10">
      <Tabs defaultValue="about" className="w-full">
        <div className="w-full flex items-center justify-center">
          <TabsList className="h-auto p-0 rounded-full bg-[#F7F7F7]">
            <TabsTrigger
              value="about"
              className="py-3 px-6 text-base font-normal lg:min-w-[404px] rounded-full data-[state=active]:shadow-none data-[state=active]:bg-[#FFD3C2]"
            >
              Giới thiệu chung
            </TabsTrigger>
            <TabsTrigger
              value="letter"
              className="py-3 px-6 text-base font-normal lg:min-w-[404px] rounded-full data-[state=active]:shadow-none data-[state=active]:bg-[#FFD3C2]"
            >
              Thư ngỏ
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          value="about"
          className="mt-16 w-full justify-items-center"
        >
          <div className="w-full max-w-4xl 2xl:max-w-[966px] flex flex-col items-center justify-center space-y-10">
            <h1 className="text-[32px] leading-10 text-center">
              Giới thiệu cổng pháp luật quốc gia
            </h1>

            <div className="flex flex-col gap-3 text-base text-justify">
              <p>
                Nhằm tăng cường ứng dụng công nghệ thông tin, chuyển đổi số
                trong công tác xây dựng pháp luật, thi hành pháp luật, phổ biến,
                giáo dục pháp luật (PBGDPL), gắn với thực hiện chủ trương xây
                dựng Chính phủ điện tử, thực hiện chỉ đạo của Thủ tướng Chính
                phủ tại Công văn số 4350/VPCP-PL ngày 17/5/2025 của Văn phòng
                Chính phủ về xây dựng Cổng Pháp luật quốc gia, Bộ Tư pháp đã xây
                dựng Cổng Pháp luật quốc gia là một kênh chính thống với mục
                đích phục vụ kịp thời, đầy đủ chính xác việc tra cứu thông tin
                pháp luật của người dân, doanh nghiệp; giải đáp các câu hỏi về
                các nội dung, tình huống pháp luật mà người dân, doanh nghiệp
                quan tâm, đồng thời thực hiện việc giải quyết phản ánh kiến nghị
                của người dân doanh nghiệp trên môi trường số bảo đảm nhanh
                chóng, kịp thời, chính xác, qua đó đổi mới, nâng cao hiệu quả
                công tác xây dựng pháp luật, thi hành pháp luật.
              </p>
              <p>
                Cổng Pháp luật quốc gia có các chuyên mục, tính năng trực tuyến,
                ứng dụng trí tuệ nhân tạo trong giải đáp pháp luật thông qua ứng
                dụng AI Pháp luật. Đồng thời, Cổng cũng kết nối thông tin với
                một số Cổng, Trang Thông tin có liên quan để tạo điều kiện cho
                người dân, doanh nghiệp truy cập như: Cổng Thông tin điện tử
                Đảng Cộng sản Việt Nam; Cổng Thông tin điện tử Quốc hội; Cổng
                Thông tin điện tử Chính phủ; Công báo nước CHXHCN Việt Nam; Cơ
                sở dữ liệu quốc gia về thủ tục hành chính; Cổng Thông tin điện
                tử Bộ Tư pháp; Cổng Thông tin điện tử phổ biến, giáo dục pháp
                luật quốc gia; Cơ sở dữ liệu quốc gia về văn bản pháp luật; Cơ
                sở dữ liệu văn bản quy phạm pháp luật của LuatVietnam.vn; Trang
                Thông tin điện tử Liên đoàn Thương mại và Công nghiệp Việt Nam;
                Cổng Thông tin quốc gia về đăng ký doanh nghiệp; Trang Thông tin
                điện tử Hội Luật gia Việt Nam; Trang Thông tin điện tử Liên đoàn
                luật sư Việt Nam; Cổng Thông tin Nghị quyết 57. Để tạo điều kiện
                thuận lợi cho người dân, doanh nghiệp khai thác thông tin, Cổng
                Pháp luật quốc gia có chức năng tích hợp với ứng dụng trên thiết
                bị di động.
              </p>
              <p>
                Trong thời gian tới, Cổng Pháp luật quốc gia tiếp tục được hoàn
                thiện. Chúng tôi mong rằng, Cổng Pháp luật quốc gia sẽ thực sự
                trở thành phương tiện hữu hiệu, địa chỉ tin cậy để phục vụ hiệu
                quả công tác xây dựng pháp luật, thi hành pháp luật, PBGDPL, đáp
                ứng nhu cầu tìm hiểu pháp luật của người dân, doanh nghiệp và
                đóng góp thiết thực trong việc đưa pháp luật vào cuộc sống, xây
                dựng Nhà nước pháp quyền XHCN của Nhân dân, do Nhân dân và vì
                Nhân dân.v
              </p>
            </div>

            <Image
              src={NghiQuyet}
              alt="Nghị quyết"
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </TabsContent>

        <TabsContent
          value="letter"
          className="mt-16 w-full justify-items-center"
        >
          <div className="w-full max-w-4xl 2xl:max-w-[966px] flex flex-col items-center justify-center">
            <Image
            src={ThuNgo_1}
            alt="Thư ngỏ trang 1"
            className="w-full h-auto object-cover"
            quality={100}
            priority
          />
          <Image
            src={ThuNgo_2}
            alt="Thư ngỏ trang 2"
            className="w-full h-auto object-cover"
            quality={100}
            priority
          />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

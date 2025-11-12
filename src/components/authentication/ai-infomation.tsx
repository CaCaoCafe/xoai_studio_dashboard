"use client";

import Image from "next/image";
import AI_Image from "#/images/senvang-cover.jpg";

export default function AIInfo() {
  return (
    <div className="bg-[#F5F5F5] dark:bg-muted px-16 py-6 w-full h-full">
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl">Về Sen Vàng B2B</h1>
        <div className="flex gap-2">
          <p className="text-lg leading-7 text-justify">
            <strong>Công ty CP Dịch vụ B2B Sen Vàng</strong> xin gửi lời tri ân
            sâu sắc tới Quý khách hàng và đối tác đã tin tưởng đồng hành trong
            suốt chặng đường phát triển của chúng tôi.
            <br />
            Thành lập năm 2014, Sen Vàng B2B là đơn vị tiên phong trong lĩnh vực
            cung cấp sản phẩm cho bếp ăn công nghiệp, trường học và quà tặng cho
            CBCNV tại các nhà máy lớn ở miền Bắc như: Samsung, Panasonic, Honda,
            Hoya, LG, SEI, Sumitomo…
            <br />
            Với phương châm “An toàn - Chất lượng - Uy tín”, Sen Vàng không chỉ
            cung cấp hàng hóa đảm bảo tiêu chuẩn mà còn mang đến giải pháp tối
            ưu, dịch vụ chuyên nghiệp và giá thành cạnh tranh.
            <br />
            Chúng tôi xây dựng đội ngũ nhân sự chuyên môn cao, am hiểu đặc thù
            ngành FMCG và luôn sẵn sàng đáp ứng yêu cầu khắt khe của đối tác
            doanh nghiệp. Đây chính là nền tảng giúp Sen Vàng giữ vững vị thế
            trong ngành và tiếp tục mở rộng sang các giải pháp công nghệ hỗ trợ
            vận hành - chăm sóc khách hàng.
            <br />
            Với tinh thần phụng sự và đổi mới, Sen Vàng B2B cam kết tạo ra nhiều
            giá trị bền vững cho khách hàng, đối tác và cộng đồng. Chúng tôi rất
            mong tiếp tục nhận được sự tin tưởng, ủng hộ trong giai đoạn phát
            triển tiếp theo.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-3xl">Liên hệ Sen Vàng B2B</h1>
        <div className="grid grid-cols-1 gap-4">
          <p>
            <strong>Địa chỉ Công ty: </strong>
            Số 63 phố Vạn Phúc, Phường Vạn Phúc, Quận Hà Đông, TP. Hà Nội
          </p>

          <p>
            <strong>Địa chỉ Kho: </strong>
            Nhà máy 250, Phố Và, Phường Hạp Lĩnh, Thành phố Bắc Ninh, Tỉnh Bắc
            Ninh
          </p>

          <p>
            <strong>Chi nhánh Miền Nam: </strong>
            Chi nhánh Công ty Cổ phần Dịch vụ B2B Sen Vàng tại Hồ Chí Minh
          </p>

          <p>
            <strong>Địa chỉ Chi nhánh Miền Nam: </strong>
            75 Đỗ Xuân Hợp, Phường Phúc Long B, Thành phố Thủ Đức, TP. Hồ Chí
            Minh
          </p>
          <p>
            <strong>Số điện thoại: </strong>0247.109.8181
          </p>
          <p>
            <strong>Email: </strong>info@senvangb2b.com | nhansu@senvangb2b.com
          </p>
        </div>
      </div>

      <Image src={AI_Image} alt="AI Image" className="mt-6 pb-8" />
    </div>
  );
}

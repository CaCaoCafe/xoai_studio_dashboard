"use client";

import Image from "next/image";
import AI_Image from "#/images/senvang-cover.jpg";

export default function AIInfo() {
  return (
    <div className="bg-[#F5F5F5] dark:bg-muted px-16 py-6 w-full h-full">
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl">Giới thiệu về Xoài Wedding</h1>
        <div className="flex gap-2">
          <p className="text-lg leading-7 text-justify">
            <strong>Sắp đến ngày trọng đại?</strong>  Bạn mong muốn lưu giữ những khoảnh khắc đẹp nhất 
            trong ngày cưới của mình? Giữa vô vàn các studio chụp ảnh cưới tại Nha Trang, 
            đâu là nơi có dịch vụ chuyên nghiệp, chất lượng ảnh tốt, phù hợp với phong cách 
            cá nhân và giá cả hợp lý? Vậy thì, Xoài Weddings chắc chắn là sự lựa chọn hoàn hảo dành cho bạn!
            <br />
            Với nhiều năm kinh nghiệm, Xoài Weddings không ngừng khẳng định vị thế của mình khi trở thành một 
            trong những studio chụp ảnh cưới nổi bật nhất tại Nha Trang. Được đông đảo cặp đôi yêu thích và tin tưởng lựa chọn. 
            <br />
            Vậy điều gì đã khiến Xoài Weddings ghi điểm trong mắt các cặp đôi sắp cưới đến vậy? 
            Hãy cùng khám phá những lý do sau đây nhé! 
            <br />
            Nói đến Xoài Weddings thì không thể không nhắc đến đội ngũ nhiếp ảnh gia “siêu chất lượng”! 
            Không chỉ giỏi về kỹ thuật, mỗi người trong ekip chụp ảnh đều mang trong mình một niềm đam mê 
            cháy bỏng với nghệ thuật. Với phong cách trẻ trung, sáng tạo và luôn nhạy bén trước các xu hướng mới, 
            chúng mình sẽ không ngừng tìm tòi những góc chụp mới lạ, độc đáo, luôn tìm cách biến mỗi bộ ảnh cưới trở thành 
            một tác phẩm nghệ thuật cá nhân hóa theo phong cách của từng cặp đôi.
            <br />
            Điều khiến bạn cảm thấy đặc biệt khi làm việc cùng ekip nhà Xoài chính là sự tận tâm và 
            không khí thoải mái mà chúng mình mang lại. Bạn sẽ không còn cảm giác gượng gạo trước ống kính, 
            mà ngược lại, sẽ thấy tự nhiên và vui vẻ hơn bao giờ hết! vì chúng mình sẽ luôn lắng nghe mong muốn của bạn, 
            tư vấn nhiệt tình, giúp bạn tự tin tỏa sáng trong từng khoảnh khắc nè!
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-3xl">Liên hệ XOÀI WEDDINGS</h1>
        <div className="grid grid-cols-1 gap-4">
          <p>
            <strong>Địa chỉ Studio: </strong>
            125 Thích Quảng Đức - Nha Trang
          </p>

          <p>
            <strong>Số điện thoại: </strong>0788.426.406
          </p>
          <p>
            <strong>Email: </strong>zennguyenphoto@gmail.com
          </p>
        </div>
      </div>

      <Image src={AI_Image} alt="AI Image" className="mt-6 pb-8" />
    </div>
  );
}

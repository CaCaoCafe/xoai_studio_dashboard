import Link from "next/link";
import NotFoundImg from "#/not-found.svg";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="max-w-md grid grid-cols-1 gap-2 justify-items-center">
        <Image
          src={NotFoundImg}
          alt="Không tìm thấy trang"
          className="h-36 w-auto"
          priority
          unoptimized
        />
        <h1
          style={{
            fontSize: "120px",
            fontWeight: "700",
            color: "rgb(237 107 54 / 80%)",
            textShadow: "1px 4px 6px #fff, 0 0 0 #000, 1px 4px 6px #fff",
          }}
        >
          404
        </h1>
        <p className="text-center font-medium text-3xl">
          Không tìm thấy trang liên kết!
        </p>
        <Button className="mt-10 rounded-full w-full" asChild>
          <Link href="/">Quay lại trang chủ</Link>
        </Button>
      </div>
    </div>
  );
}

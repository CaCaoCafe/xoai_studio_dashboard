import Link from "next/link";
import NotFoundImg from "#/not-found.svg";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="fixed inset-0 z-[99] flex flex-col items-center justify-center min-h-screen bg-background">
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
            fontWeight: "900",
            color: "rgb(240 24 24 / 80%)",
            textShadow: "1px 4px 6px #fff, 0 0 0 #000, 1px 4px 6px #fff",
          }}
        >
          404
        </h1>
        <p className="text-center font-medium text-2xl">
          Không tìm thấy trang liên kết!
        </p>
        <Button className="mt-10 w-full" asChild>
          <Link href="/">Quay lại trang chủ</Link>
        </Button>
      </div>
    </div>
  );
}

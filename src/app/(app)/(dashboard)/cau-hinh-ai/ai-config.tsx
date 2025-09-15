"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Check } from "lucide-react";
import { useState } from "react";

export default function AIConfig() {
  const [responseStyle, setResponseStyle] = useState("default");
  const [responseLength, setResponseLength] = useState("default");

  return (
    <>
      <SitebarHeader>
        <div className="flex flex-col">
          <h1 className="text-xl font-medium">Cấu hình trợ lý ảo AI</h1>
          <p className="line-clamp-1">
            Giới thiệu về bản thân bạn để có câu trả lời tốt và cá nhân hơn
          </p>
        </div>
      </SitebarHeader>

      <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16">
        <div className="flex flex-col gap-2">
          <Label htmlFor="about-yourself" className="text-lg">
            Bạn muốn trợ lý ảo AI gọi bạn là gì?
          </Label>
          <Input
            id="about-yourself"
            placeholder="Tên gọi"
            className="h-14 rounded border-[#0000003B]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="position" className="text-lg">
            Bạn làm gì?
          </Label>
          <Input
            id="position"
            placeholder="Cán bộ, viên chức..."
            className="h-14 rounded border-[#0000003B]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="response-style" className="text-lg">
            Chọn phong cách trả lời cho trợ lý AI
          </Label>
          <div className="flex flex-wrap gap-2">
            <Button
              className="rounded-full"
              onClick={() => setResponseStyle("default")}
              variant={responseStyle === "default" ? "default" : "outline"}
            >
              {responseStyle === "default" && <Check />}
              Mặc định
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseStyle("analysis")}
              variant={responseStyle === "analysis" ? "default" : "outline"}
            >
              {responseStyle === "analysis" && <Check />}
              Phân tích
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseStyle("guidance")}
              variant={responseStyle === "guidance" ? "default" : "outline"}
            >
              {responseStyle === "guidance" && <Check />}
              Hướng dẫn
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="response-length" className="text-lg">
            Chọn độ dài câu trả lời
          </Label>
          <div className="flex flex-wrap gap-2">
            <Button
              className="rounded-full"
              onClick={() => setResponseLength("default")}
              variant={responseLength === "default" ? "default" : "outline"}
            >
              {responseLength === "default" && <Check />}
              Mặc định
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseLength("longer")}
              variant={responseLength === "longer" ? "default" : "outline"}
            >
              {responseLength === "longer" && <Check />}
              Dài hơn
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseLength("shorter")}
              variant={responseLength === "shorter" ? "default" : "outline"}
            >
              {responseLength === "shorter" && <Check />}
              Ngắn hơn
            </Button>
          </div>
        </div>

        <Separator />

        <div className="flex justify-end gap-2">
          <Button className="rounded-full" size="lg" variant="outline">
            Hủy
          </Button>
          <Button
            className="rounded-full bg-[#006FFF] hover:bg-[#006FFF]/80"
            size="lg"
          >
            Lưu lại
          </Button>
        </div>
      </div>
    </>
  );
}

"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  getTuyChinhAI,
  createTuyChinhAI,
  updateTuyChinhAI,
} from "@/lib/data/tuy-chinh-ai";
import { getErrorMessage } from "@/lib/error-message";
import { Check, Loader, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";

export default function AIConfig() {
  const { data, error, isLoading, mutate } = useSWR(
    ["tuy-chinh-ai"],
    ([,]) => getTuyChinhAI(),
    { revalidateOnFocus: false, shouldRetryOnError: false }
  );

  // Prevent multiple creations + reactive state for UI loading indicator
  const isCreatingDefaultRef = useRef(false);
  const [creatingDefault, setCreatingDefault] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (
      !isLoading &&
      data &&
      Array.isArray(data.items) &&
      data.items.length === 0 &&
      !isCreatingDefaultRef.current
    ) {
      isCreatingDefaultRef.current = true;
      setCreatingDefault(true);
      (async () => {
        try {
          await createTuyChinhAI({
            ten: "",
            luu_y_he_thong: "mặc định",
            du_lieu_noi_dung: "mặc định",
          });

          await mutate();
        } catch (e) {
          console.log("Failed to create default AI config", e);
        } finally {
          setCreatingDefault(false);
        }
      })();
    }
  }, [isLoading, data, mutate]);

  const [name, setName] = useState("");
  const [responseStyle, setResponseStyle] = useState("mặc định");
  const [responseLength, setResponseLength] = useState("mặc định");
  const initializedFromDataRef = useRef(false);

  // Hydrate UI state from the first config item once data is available (backend now returns VN values)
  useEffect(() => {
    if (
      !creatingDefault &&
      data &&
      data.items.length > 0 &&
      !initializedFromDataRef.current
    ) {
      const first = data.items[0];
      setName(first.ten || "");
      const style = (first.luu_y_he_thong || "").trim();
      const lengthVal = (first.du_lieu_noi_dung || "").trim();
      const allowedStyles = ["mặc định", "phân tích", "hướng dẫn"];
      const allowedLengths = ["mặc định", "dài hơn", "ngắn hơn"];
      if (allowedStyles.includes(style)) setResponseStyle(style);
      if (allowedLengths.includes(lengthVal)) setResponseLength(lengthVal);
      initializedFromDataRef.current = true;
    }
  }, [data, creatingDefault]);

  if (error) {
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

        <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16 items-center justify-center">
          <div className="text-center">
            Có lỗi xảy ra, vui lòng thử lại sau.
          </div>
        </div>
      </>
    );
  }

  if (isLoading || !data || creatingDefault) {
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

        <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16 items-center justify-center">
          <div className="flex items-center gap-2">
            <Loader className="size-5 animate-spin" />
            Đang tải dữ liệu...
          </div>
        </div>
      </>
    );
  }

  const handleUpdate = async () => {
    if (!data || data.items.length === 0) return;
    const id = data.items[0].id;
    setIsUpdating(true);
    try {
      await updateTuyChinhAI(id, {
        ten: name,
        luu_y_he_thong: responseStyle,
        du_lieu_noi_dung: responseLength,
      });
      await mutate();
      toast.success("Cập nhật thành công!");
    } catch (e: any) {
      toast.error(
        getErrorMessage(
          e.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại."
        )
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const resetConfig = () => {
    if (!data || data.items.length === 0) return;
    setName(data.items[0].ten);
    setResponseStyle(data.items[0].luu_y_he_thong);
    setResponseLength(data.items[0].du_lieu_noi_dung);
  };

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
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="response-style" className="text-lg">
            Chọn phong cách trả lời cho trợ lý AI
          </Label>
          <div className="flex flex-wrap gap-2">
            <Button
              className="rounded-full"
              onClick={() => setResponseStyle("mặc định")}
              variant={responseStyle === "mặc định" ? "default" : "outline"}
            >
              {responseStyle === "mặc định" && <Check />}
              Mặc định
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseStyle("phân tích")}
              variant={responseStyle === "phân tích" ? "default" : "outline"}
            >
              {responseStyle === "phân tích" && <Check />}
              Phân tích
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseStyle("hướng dẫn")}
              variant={responseStyle === "hướng dẫn" ? "default" : "outline"}
            >
              {responseStyle === "hướng dẫn" && <Check />}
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
              onClick={() => setResponseLength("mặc định")}
              variant={responseLength === "mặc định" ? "default" : "outline"}
            >
              {responseLength === "mặc định" && <Check />}
              Mặc định
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseLength("dài hơn")}
              variant={responseLength === "dài hơn" ? "default" : "outline"}
            >
              {responseLength === "dài hơn" && <Check />}
              Dài hơn
            </Button>
            <Button
              className="rounded-full"
              onClick={() => setResponseLength("ngắn hơn")}
              variant={responseLength === "ngắn hơn" ? "default" : "outline"}
            >
              {responseLength === "ngắn hơn" && <Check />}
              Ngắn hơn
            </Button>
          </div>
        </div>

        <Separator />

        <div className="flex justify-end gap-2">
          <Button
            className="rounded-full"
            size="lg"
            variant="outline"
            disabled={isUpdating}
            onClick={resetConfig}
          >
            Hủy
          </Button>
          <Button
            className="rounded-full bg-[#006FFF] hover:bg-[#006FFF]/80"
            size="lg"
            onClick={handleUpdate}
            disabled={isUpdating}
          >
            {isUpdating && <Loader2 className="animate-spin" />}
            {isUpdating ? "Đang lưu..." : "Lưu lại"}
          </Button>
        </div>
      </div>
    </>
  );
}

import AIAvatar from "@/components/ai-avatart";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDownToLine } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface DocumentSummary {
  title: string;
  identificationNumber: string;
  agency: string;
  type: string;
  releaseDate: string;
  effectiveDate: string;
  field: string;
  gazetteNumber: string;
  gazetteDate: string;
  signatory: string;
  invavlidationDate: string;
  isValid: string;
  summary: string;
  url: string;
}

interface DocumentSummaryProps {
  data: DocumentSummary;
}

export default function DocumentSummary({ data }: DocumentSummaryProps) {
  const leftColumnData = [
    { label: "Cơ quan ban hành:", value: data.agency },
    { label: "Số hiệu:", value: data.identificationNumber },
    { label: "Loại văn bản:", value: data.type },
    { label: "Ngày ban hành:", value: data.releaseDate },
    { label: "Áp dụng:", value: data.effectiveDate },
    { label: "Lĩnh vực:", value: data.field },
  ];

  const rightColumnData = [
    { label: "Số công báo:", value: data.gazetteNumber },
    { label: "Ngày đăng công báo:", value: data.gazetteDate },
    { label: "Người ký:", value: data.signatory },
    { label: "Ngày hết hiệu lực:", value: data.invavlidationDate },
    { label: "Tình trạng hiệu lực:", value: data.isValid },
  ];

  const isLg = useIsLg();

  return (
    <Card className="w-full shadow-none border-none p-0">
      <CardContent className="px-0 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-[#4F49502E] rounded-3xl overflow-hidden">
          <div className="border-r border-[#4F49502E]">
            {leftColumnData.map((item, index) => (
              <div key={index} className="grid grid-cols-2">
                <div
                  className={cn(
                    "px-4 py-3 font-medium bg-[#FFF0EB] ",
                    index !== leftColumnData.length - 1 &&
                      "border-b border-[#4F49502E]",
                    !isLg && "border-b border-[#4F49502E]"
                  )}
                >
                  {item.label}
                </div>
                <div
                  className={cn(
                    "px-4 py-3 bg-white border-l",
                    index !== leftColumnData.length - 1 &&
                      "border-b border-[#4F49502E]",
                    !isLg && "border-b border-[#4F49502E]"
                  )}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div>
            {rightColumnData.map((item, index) => (
              <div key={index} className="grid grid-cols-2">
                <div className="px-4 py-3 font-medium bg-[#FFF0EB] border-b border-[#4F49502E]">
                  {item.label}
                </div>
                <div className="px-4 py-3 bg-white border-b border-l border-[#4F49502E]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-[22px]">Tóm tắt văn bản</h2>
          <div className="flex gap-3">
            <AIAvatar />
            <p className="text-justify">{data.summary}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-[22px]">Tải văn bản</h2>
          <Button
            asChild
            className="whitespace-normal cursor-pointer rounded-full p-4! min-h-[56px] border border-[#5C555E5C] text-[#276FFF] font-normal text-base justify-between bg-transparent hover:bg-transparent hover:underline"
          >
            <Link href={data.url} target="_blank" rel="noopener noreferrer">
              <div className="flex items-center gap-2">
                <Icons.pdf className="size-6!" />
                <span className="line-clamp-1">{data.title}</span>
              </div>
              <ArrowDownToLine className="size-6! text-[#C63900]" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const LG_BREAKPOINT = 1024;
function useIsLg() {
  const [isLg, setIsLg] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${LG_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsLg(window.innerWidth >= LG_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsLg(window.innerWidth >= LG_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isLg;
}

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface OrderBadgeProps {
  variant:
    | "creating"
    | "pending"
    | "done"
    | "confirmed"
    | "cancelled"
    | "quantity_warning";
  className?: string;
}

const statusStyles: Record<OrderBadgeProps["variant"], string> = {
  creating: "bg-[#F3E8FF] text-[#7C3AED]",
  pending: "bg-[#FFF4CE] text-[#B76E00]",
  done: "bg-[#D9E8FF] text-[#1E65D6]",
  confirmed: "bg-[#DFF5DF] text-[#2E7D32]",
  cancelled: "bg-red-100 text-destructive",
  quantity_warning: "bg-[#FFF0F0] text-[#D14343]",
};

const statusLabels: Record<OrderBadgeProps["variant"], string> = {
  creating: "Đang tạo đơn hàng lại",
  pending: "Chờ duyệt phản hồi",
  confirmed: "Duyệt phản hồi",
  done: "Đã phản hồi khách hàng",
  cancelled: "Đã hủy",
  quantity_warning: "Cảnh báo số lượng",
};

export default function OrderBadge({ variant, className }: OrderBadgeProps) {
  return (
    <Badge className={cn(statusStyles[variant], "rounded", className)}>
      {statusLabels[variant]}
    </Badge>
  );
}

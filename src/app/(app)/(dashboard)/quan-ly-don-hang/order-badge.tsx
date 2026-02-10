import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface OrderBadgeProps {
  variant: "pending" | "shipped" | "confirmed" | "cancelled";
  className?: string;
}

const statusStyles: Record<OrderBadgeProps["variant"], string> = {
  pending: "bg-[#FFF4CE] text-[#B76E00]",
  shipped: "bg-[#D9E8FF] text-[#1E65D6]",
  confirmed: "bg-[#DFF5DF] text-[#2E7D32]",
  cancelled: "bg-red-100 text-destructive",
};

const statusLabels: Record<OrderBadgeProps["variant"], string> = {
  pending: "Chờ duyệt đơn hàng",
  shipped: "Đang vận chuyển",
  confirmed: "Đã duyệt đơn hàng",
  cancelled: "Đã hủy",
};

export default function OrderBadge({ variant, className }: OrderBadgeProps) {
  return (
    <Badge className={cn(statusStyles[variant], "rounded", className)}>
      {statusLabels[variant]}
    </Badge>
  );
}

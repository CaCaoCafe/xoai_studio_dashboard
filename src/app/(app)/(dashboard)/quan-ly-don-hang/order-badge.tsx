import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface OrderBadgeProps {
  variant: "pending" | "shipping" | "completed" | "canceled";
  className?: string;
}

const statusStyles: Record<OrderBadgeProps["variant"], string> = {
  pending: "bg-[#FFF4CE] text-[#B76E00]",
  shipping: "bg-[#D9E8FF] text-[#1E65D6]",
  completed: "bg-[#DFF5DF] text-[#2E7D32]",
  canceled: "bg-red-100 text-destructive",
};

const statusLabels: Record<OrderBadgeProps["variant"], string> = {
  pending: "Đang giao dịch",
  shipping: "Đang vận chuyển",
  completed: "Đã hoàn thành",
  canceled: "Đã hủy",
};

export default function OrderBadge({ variant, className }: OrderBadgeProps) {
  return (
    <Badge className={cn(statusStyles[variant], "rounded", className)}>
      {statusLabels[variant]}
    </Badge>
  );
}

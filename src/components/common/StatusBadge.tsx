import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "UP" | "DOWN";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        status === "UP"
          ? "bg-status-up/10 text-status-up"
          : "bg-status-down/10 text-status-down",
        className
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          status === "UP" ? "bg-status-up animate-pulse" : "bg-status-down"
        )}
      />
      {status}
    </span>
  );
}

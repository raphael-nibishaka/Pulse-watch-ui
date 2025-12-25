
import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: "default" | "success" | "danger";
  className?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  description,
  variant = "default",
  className,
}: StatCardProps) {
  return (
    <Card className={cn(
      "animate-fade-in border-none shadow-lg bg-card/50 backdrop-blur-sm overflow-hidden group hover:scale-[1.02] transition-all duration-300",
      className
    )}>
      <CardContent className="p-6 relative">
        {/* Subtle decorative background icon */}
        <Icon className={cn(
          "absolute -right-2 -bottom-2 h-20 w-20 opacity-[0.03] group-hover:scale-110 transition-transform duration-500",
          variant === "success" && "text-emerald-500",
          variant === "danger" && "text-rose-500",
          variant === "default" && "text-primary"
        )} />

        <div className="flex items-center justify-between relative z-10">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{title}</p>
            <div className="flex items-baseline gap-1">
              <p
                className={cn(
                  "text-3xl font-extrabold tracking-tight",
                  variant === "success" && "text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.2)]",
                  variant === "danger" && "text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.2)]",
                  variant === "default" && "text-foreground"
                )}
              >
                {value}
              </p>
            </div>
            {description && (
              <p className="text-xs font-medium text-muted-foreground/80 flex items-center gap-1.5 mt-2">
                <span className={cn(
                  "h-1.5 w-1.5 rounded-full animate-pulse",
                  variant === "success" ? "bg-emerald-500" : variant === "danger" ? "bg-rose-500" : "bg-primary"
                )} />
                {description}
              </p>
            )}
          </div>
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl shadow-inner group-hover:rotate-6 transition-transform",
              variant === "default" && "bg-primary/10 text-primary",
              variant === "success" && "bg-emerald-500/10 text-emerald-500",
              variant === "danger" && "bg-rose-500/10 text-rose-500"
            )}
          >
            <Icon className="h-7 w-7" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

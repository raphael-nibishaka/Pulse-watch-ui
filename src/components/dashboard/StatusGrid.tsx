import { Monitor } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { cn } from "@/lib/utils";

interface StatusGridProps {
  monitors: Monitor[];
  className?: string;
}

export function StatusGrid({ monitors, className }: StatusGridProps) {
  return (
    <Card className={cn("animate-fade-in", className)}>
      <CardHeader>
        <CardTitle className="text-lg">Service Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {monitors.map((monitor) => (
            <div
              key={monitor.id}
              className={cn(
                "flex flex-col items-center justify-center p-4 rounded-lg border transition-colors",
                monitor.status === "UP"
                  ? "bg-status-up/5 border-status-up/20 hover:border-status-up/40"
                  : "bg-status-down/5 border-status-down/20 hover:border-status-down/40"
              )}
            >
              <div
                className={cn(
                  "h-3 w-3 rounded-full mb-2",
                  monitor.status === "UP"
                    ? "bg-status-up animate-pulse"
                    : "bg-status-down"
                )}
              />
              <p className="text-sm font-medium text-center truncate w-full">
                {monitor.name}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {monitor.responseTime}ms
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

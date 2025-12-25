
import { Monitor } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ExternalLink, Trash2, Edit, Clock, Zap, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

interface MonitorCardProps {
  monitor: Monitor;
  onEdit?: (monitor: Monitor) => void;
  onDelete?: (id: number) => void;
  className?: string;
}

export function MonitorCard({
  monitor,
  onEdit,
  onDelete,
  className,
}: MonitorCardProps) {
  const relativeTime = formatDistanceToNow(new Date(monitor.lastChecked), { addSuffix: true });

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-primary/30 bg-card/50 backdrop-blur-sm border-none shadow-lg",
        className
      )}
    >
      <div className={cn(
        "absolute top-0 left-0 w-1 h-full transition-all duration-300 group-hover:w-2",
        monitor.status === "UP" ? "bg-emerald-500" : "bg-rose-500"
      )} />

      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-3">
              <div className={cn(
                "h-8 w-8 rounded-lg flex items-center justify-center transition-colors shadow-inner",
                monitor.status === "UP" ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
              )}>
                <Globe className="h-4 w-4" />
              </div>
              <h3 className="font-bold text-lg truncate group-hover:text-primary transition-colors">{monitor.name}</h3>
              <StatusBadge status={monitor.status} />
            </div>

            <a
              href={monitor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 text-xs text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all truncate max-w-full font-medium"
            >
              <ExternalLink className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">{monitor.url}</span>
            </a>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Response Time</span>
                <div className="flex items-center gap-1.5 text-foreground font-mono font-bold">
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                  <span>{monitor.responseTime}ms</span>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Last Check</span>
                <div className="flex items-center gap-1.5 text-foreground font-medium text-xs">
                  <Clock className="h-3.5 w-3.5 text-blue-500" />
                  <span>{relativeTime}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
            {onEdit && (
              <Button
                variant="secondary"
                size="icon"
                onClick={() => onEdit(monitor)}
                className="h-9 w-9 rounded-xl shadow-sm hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="secondary"
                size="icon"
                onClick={() => onDelete(monitor.id)}
                className="h-9 w-9 rounded-xl shadow-sm text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

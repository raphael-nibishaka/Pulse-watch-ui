import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { LogEntry } from "@/types";
import { format } from "date-fns";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

interface LogsTableProps {
  logs: LogEntry[];
}

export function LogsTable({ logs }: LogsTableProps) {
  return (
    <Card className="overflow-hidden border-none shadow-lg bg-card/50 backdrop-blur-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b border-border/50">
              <TableHead className="w-[200px] font-semibold text-muted-foreground">Timestamp</TableHead>
              <TableHead className="font-semibold text-muted-foreground">Monitor</TableHead>
              <TableHead className="font-semibold text-muted-foreground">Status</TableHead>
              <TableHead className="font-semibold text-muted-foreground">Response Time</TableHead>
              <TableHead className="font-semibold text-muted-foreground text-right">HTTP Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...logs].reverse().map((log) => (
              <TableRow key={log.id} className="group hover:bg-muted/30 transition-colors border-b border-border/40">
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {format(new Date(log.timestamp), "MMM d, HH:mm:ss")}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-semibold group-hover:text-primary transition-colors">
                    {log.monitorName}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={log.status === "UP" ? "default" : "destructive"}
                    className={`gap-1.5 px-2.5 py-0.5 font-medium ${
                      log.status === "UP"
                        ? "bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/20 shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)]"
                        : "bg-rose-500/15 text-rose-500 hover:bg-rose-500/20 shadow-[0_0_15px_-3px_rgba(244,63,94,0.3)]"
                    }`}
                  >
                    {log.status === "UP" ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {log.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500/50" />
                    <span className="font-mono text-sm">{log.responseTime}ms</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  {log.statusCode ? (
                    <span className={`font-mono text-sm px-2 py-0.5 rounded ${
                      log.statusCode >= 200 && log.statusCode < 300
                        ? "text-emerald-500/80"
                        : "text-rose-500/80"
                    }`}>
                      {log.statusCode}
                    </span>
                  ) : (
                    <span className="text-muted-foreground/50">--</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}

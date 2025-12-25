import { RefreshCw, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogsTable } from "@/components/logs/LogsTable";
import { Loader } from "@/components/common/Loader";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import { useLogs } from "@/hooks/useLogs";

export default function Logs() {
  const { data: logs, isLoading, error, refetch, isFetching } = useLogs();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader text="Loading logs..." />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        message="Failed to load logs. Make sure your backend is running."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Logs</h1>
          <p className="text-muted-foreground mt-1">
            View uptime check history
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
          className="gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {logs && logs.length > 0 ? (
        <LogsTable logs={logs} />
      ) : (
        <EmptyState
          icon={FileText}
          title="No logs yet"
          description="Logs will appear here once your monitors start checking services."
        />
      )}
    </div>
  );
}

import { useState } from "react";
import { Plus, RefreshCw, Monitor as MonitorIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MonitorCard } from "@/components/monitors/MonitorCard";
import { MonitorForm } from "@/components/monitors/MonitorForm";
import { Loader } from "@/components/common/Loader";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import {
  useMonitors,
  useCreateMonitor,
  useUpdateMonitor,
  useDeleteMonitor,
} from "@/hooks/useMonitors";
import { useToast } from "@/hooks/use-toast";
import type { Monitor } from "@/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function Monitors() {
  const { data: monitors, isLoading, error, refetch, isFetching } = useMonitors();
  const createMonitor = useCreateMonitor();
  const updateMonitor = useUpdateMonitor();
  const deleteMonitor = useDeleteMonitor();
  const { toast } = useToast();

  const [formOpen, setFormOpen] = useState(false);
  const [editingMonitor, setEditingMonitor] = useState<Monitor | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const handleCreate = async (data: { name: string; url: string }) => {
    try {
      await createMonitor.mutateAsync(data);
      setFormOpen(false);
      toast({
        title: "Monitor created",
        description: `${data.name} has been added to monitoring.`,
      });
    } catch {
      toast({
        title: "Failed to create monitor",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (monitor: Monitor) => {
    setEditingMonitor(monitor);
  };

  const handleUpdate = async (data: { name: string; url: string }) => {
    if (!editingMonitor) return;
    try {
      await updateMonitor.mutateAsync({ id: editingMonitor.id, data });
      setEditingMonitor(null);
      toast({
        title: "Monitor updated",
        description: `${data.name} has been updated.`,
      });
    } catch {
      toast({
        title: "Failed to update monitor",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async () => {
    if (deleteId === null) return;
    try {
      await deleteMonitor.mutateAsync(deleteId);
      setDeleteId(null);
      toast({
        title: "Monitor deleted",
        description: "The monitor has been removed.",
      });
    } catch {
      toast({
        title: "Failed to delete monitor",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader text="Loading monitors..." />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        message="Failed to load monitors. Make sure your backend is running."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monitors</h1>
          <p className="text-muted-foreground mt-1">
            Manage your monitored services
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button onClick={() => setFormOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Monitor
          </Button>
        </div>
      </div>

      {monitors && monitors.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {monitors.map((monitor) => (
            <MonitorCard
              key={monitor.id}
              monitor={monitor}
              onEdit={handleEdit}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={MonitorIcon}
          title="No monitors yet"
          description="Add your first monitor to start tracking service uptime and response times."
          action={
            <Button onClick={() => setFormOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Monitor
            </Button>
          }
        />
      )}

      <MonitorForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleCreate}
        isLoading={createMonitor.isPending}
        mode="create"
      />

      <MonitorForm
        open={!!editingMonitor}
        onOpenChange={(open) => !open && setEditingMonitor(null)}
        onSubmit={handleUpdate}
        isLoading={updateMonitor.isPending}
        initialData={editingMonitor || undefined}
        mode="edit"
      />

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Monitor</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this monitor? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

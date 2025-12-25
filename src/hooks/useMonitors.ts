import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { monitorService } from "@/services/api";
import type { CreateMonitorRequest, UpdateMonitorRequest } from "@/types";

export function useMonitors() {
  return useQuery({
    queryKey: ["monitors"],
    queryFn: monitorService.getAll,
    refetchInterval: 30000, // Auto-refresh every 30 seconds
  });
}

export function useCreateMonitor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateMonitorRequest) => monitorService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["monitors"] });
    },
  });
}

export function useUpdateMonitor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateMonitorRequest }) =>
      monitorService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["monitors"] });
    },
  });
}

export function useDeleteMonitor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => monitorService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["monitors"] });
    },
  });
}

import { useQuery } from "@tanstack/react-query";
import { logService } from "@/services/api";

/**
 * useLogs Hook
 *
 * Managed query for retrieving system uptime logs.
 * Provides real-time synchronization with the backend auditing service.
 */
export function useLogs() {
  return useQuery({
    queryKey: ["logs"],
    queryFn: logService.getAll,
    refetchInterval: 30000,
  });
}

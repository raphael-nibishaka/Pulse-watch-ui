import { useQuery } from "@tanstack/react-query";
import { logService } from "@/services/api";

export function useLogs() {
  return useQuery({
    queryKey: ["logs"],
    queryFn: logService.getAll,
    refetchInterval: 30000, 
  });
}

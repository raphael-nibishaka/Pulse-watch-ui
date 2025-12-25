export interface Monitor {
  id: number;
  name: string;
  url: string;
  status: "UP" | "DOWN";
  responseTime: number;
  lastChecked: string;
  interval?: number;
}

export interface LogEntry {
  id: number;
  monitorId: number;
  monitorName: string;
  status: "UP" | "DOWN";
  responseTime: number;
  timestamp: string;
  statusCode?: number;
}

export interface HealthStatus {
  status: "healthy" | "unhealthy";
  timestamp: string;
}

export interface DashboardStats {
  totalServices: number;
  servicesUp: number;
  servicesDown: number;
  avgResponseTime: number;
}

export interface CreateMonitorRequest {
  name: string;
  url: string;
  interval?: number;
}

export interface UpdateMonitorRequest {
  name?: string;
  url?: string;
  interval?: number;
}

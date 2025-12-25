import type { Monitor, LogEntry, HealthStatus, CreateMonitorRequest, UpdateMonitorRequest } from "@/types";

const API_BASE_URL = "http://localhost:8080/api";

async function fetchWithError<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export const monitorService = {
  getAll: async (): Promise<Monitor[]> => {
    return fetchWithError<Monitor[]>(`${API_BASE_URL}/monitors`);
  },

  getById: async (id: number): Promise<Monitor> => {
    return fetchWithError<Monitor>(`${API_BASE_URL}/monitors/${id}`);
  },

  create: async (data: CreateMonitorRequest): Promise<Monitor> => {
    return fetchWithError<Monitor>(`${API_BASE_URL}/monitors`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: async (id: number, data: UpdateMonitorRequest): Promise<Monitor> => {
    return fetchWithError<Monitor>(`${API_BASE_URL}/monitors/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  delete: async (id: number): Promise<void> => {
    await fetch(`${API_BASE_URL}/monitors/${id}`, {
      method: "DELETE",
    });
  },
};

export const logService = {
  getAll: async (): Promise<LogEntry[]> => {
    return fetchWithError<LogEntry[]>(`${API_BASE_URL}/logs`);
  },
};

export const healthService = {
  check: async (): Promise<HealthStatus> => {
    return fetchWithError<HealthStatus>(`${API_BASE_URL}/health`);
  },
};

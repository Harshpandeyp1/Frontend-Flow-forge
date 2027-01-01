import { api } from "./api";

import type {
  ApiResponse,
  DashboardOverview,
} from "@/types/dashboard";

// Fetch the complete dashboard overview from Spring Boot.
export const getDashboardOverview = async (): Promise<DashboardOverview> => {
  const response = await api.get<ApiResponse<DashboardOverview>>(
    "/api/dashboard/overview"
  );

  // Return the actual dashboard data, not the API wrapper.
  return response.data.data;
};
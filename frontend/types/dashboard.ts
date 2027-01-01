// Represents the lifecycle statistics of workflows.
export interface WorkflowStats {
  total: number;
  draft: number;
  active: number;
  archived: number;
}

// Represents execution statistics.
export interface ExecutionStats {
  total: number;
  queued: number;
  running: number;
  completed: number;
  failed: number;
  cancelled: number;
}

// Represents one workflow in the recent workflows section.
export interface RecentWorkflow {
  id: number;
  name: string;
  description: string | null;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  createdAt: string;
  updatedAt: string;
}

// Complete dashboard response returned by the backend.
export interface DashboardOverview {
  workflowStats: WorkflowStats;
  executionStats: ExecutionStats;
  recentWorkflows: RecentWorkflow[];
}

// Standard API response wrapper used by our backend.
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: Record<string, string> | null;
  timestamp: string;
}
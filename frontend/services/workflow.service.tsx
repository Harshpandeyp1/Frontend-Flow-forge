// Import our already-configured Axios instance.
import { api } from "@/services/api";

// Import workflow-related TypeScript types.
import type {
  Workflow,
  CreateWorkflowRequest,
  UpdateWorkflowRequest,
  WorkflowStatus,
} from "@/types/workflow";

// Import the common API response structure.
import type { ApiResponse } from "@/types/dashboard";

// Create a service containing all workflow API operations.
export const workflowService = {

  // Fetch all workflows belonging to the logged-in user.
  async getAllWorkflows(): Promise<Workflow[]> {

    // Send GET request to the backend.
    const response = await api.get<ApiResponse<Workflow[]>>(
      "/api/workflows"
    );

    // Return the actual workflow data from the API response.
    return response.data.data;
  },

  // Fetch one workflow using its database ID.
  async getWorkflowById(id: number): Promise<Workflow> {

    // Send GET request with the workflow ID.
    const response = await api.get<ApiResponse<Workflow>>(
      `/api/workflows/${id}`
    );

    // Return the requested workflow.
    return response.data.data;
  },

  // Create a new workflow.
  async createWorkflow(
    request: CreateWorkflowRequest
  ): Promise<Workflow> {

    // Send workflow information to the backend.
    const response = await api.post<ApiResponse<Workflow>>(
      "/api/workflows",
      request
    );

    // Return the newly created workflow.
    return response.data.data;
  },

  // Update an existing workflow's name and description.
  async updateWorkflow(
    id: number,
    request: UpdateWorkflowRequest
  ): Promise<Workflow> {

    // Send PUT request with updated workflow information.
    const response = await api.put<ApiResponse<Workflow>>(
      `/api/workflows/${id}`,
      request
    );

    // Return the updated workflow.
    return response.data.data;
  },

  // Change the lifecycle status of a workflow.
  async updateWorkflowStatus(
    id: number,
    status: WorkflowStatus
  ): Promise<Workflow> {

    // Send PATCH request with status as a query parameter.
    const response = await api.patch<ApiResponse<Workflow>>(
      `/api/workflows/${id}/status`,
      null,
      {
        params: {
          status: status,
        },
      }
    );

    // Return the workflow with its updated status.
    return response.data.data;
  },

  // Permanently delete a workflow.
  async deleteWorkflow(id: number): Promise<void> {

    // Send DELETE request to the backend.
    await api.delete<ApiResponse<void>>(
      `/api/workflows/${id}`
    );
  },
};
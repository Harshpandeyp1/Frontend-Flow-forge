# FlowForge Frontend

Interactive visual orchestration UI for the [FlowForge](https://github.com/Harshpandeyp1/Flow-Forge) distributed DAG-based workflow engine. Built for DAG authoring, real-time execution monitoring, task log/DLQ inspection, and role-aware controls.

## Core Capabilities

- **Visual DAG Builder & Editor:** Drag-and-drop canvas for defining tasks as nodes and dependencies as directed edges, with client-side validation.
- **Real-Time Execution Monitoring:** Subscribes to WebSocket or Server-Sent Events (SSE) streams to reflect task state transitions (`PENDING`, `QUEUED`, `RUNNING`, `SUCCESS`, `FAILED`, `RETRYING`).
- **Dependency & Critical Path View:** Highlights parallel branches and execution bottlenecks when trace/timing data is available.
- **AI Workflow Assistant UI:** Prompt-based workflow JSON generation and failure-path explanations (subject to backend/model configuration).
- **Fault Tolerance & Recovery Console:** Inspection drawer for task logs, correlation IDs (`traceId`), retry counts, manual retries, and Dead-Letter Queue (DLQ) payloads.
- **Authentication & Role-Based Views:** JWT session handling, protected routes, and UI guards aligned with backend RBAC policies.

## Architecture & Tech Stack

| Layer | Technology / Approach |
| :--- | :--- |
| Framework & Language | React, TypeScript |
| Styling | Tailwind CSS |
| Transport | REST client + WebSocket / SSE manager |
| State & Graph Utilities | Normalized state maps, DFS cycle checks, layered layout helpers |
| Tooling | Vite, ESLint, Docker |

## High-Level Data Flow

1. **Authoring & Validation:** Build or generate a DAG and run client-side cycle checks before submitting to the REST API.
2. **Submission & Subscription:** Persist the workflow to receive an `executionId`, then open a scoped WebSocket or SSE stream.
3. **State Updates:** Apply incoming task events to normalized state keyed by node ID so only affected nodes re-render.
4. **Inspection & Recovery:** Open the node drawer to review logs, latency, `traceId`, retries, and retry/DLQ actions..

## Project Structure

```text
.
├── frontend/
│   └── src/
│       ├── api/          # REST client, auth interceptors, WebSocket/SSE manager
│       ├── components/   # Shared UI primitives (modals, drawers, badges)
│       ├── features/
│       │   ├── auth/     # Auth flows and route guards
│       │   ├── builder/  # DAG canvas and validation
│       │   ├── monitor/  # Live execution view, logs, critical path
│       │   └── ai/       # Prompt-to-DAG and failure explainer UI
│       ├── store/        # Workflow and execution state
│       ├── types/        # TypeScript DTOs
│       └── utils/        # Layout, cycle detection, formatters
└── README.md

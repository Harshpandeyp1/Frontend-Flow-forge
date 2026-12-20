# FlowForge — Frontend

**FlowForge Frontend** is the interactive visual orchestration interface for the [FlowForge](https://github.com/Harshpandeyp1/Flow-Forge) distributed DAG-based workflow engine. Built for real-time observability and intuitive graph authoring, it bridges complex backend scheduling mechanics—topological execution, worker heartbeats, and dead-letter recovery—with a responsive, low-latency developer dashboard.

## Core Capabilities

- **Visual DAG Builder & Editor:** Drag-and-drop workflow canvas for defining tasks as vertices and execution dependencies as directed edges, with live client-side validation.
- **Real-Time Execution Monitoring:** Subscribes to backend WebSocket / Server-Sent Events (SSE) streams to animate live node state transitions (`PENDING`, `QUEUED`, `RUNNING`, `SUCCESS`, `FAILED`, `RETRYING`) without polling.
- **Dependency & Critical Path Visualization:** Highlights parallel execution branches and visually traces the Critical Path to expose workflow bottlenecks at a glance.
- **AI Workflow Assistant UI:** Natural-language prompt interface that generates valid workflow DAG JSON directly onto the canvas and renders plain-English explanations of failure paths.
- **Fault Tolerance & Recovery Console:** Dedicated inspection panels for viewing task logs, correlation IDs (`traceId`), retry backoffs, and triggering manual retries or inspecting Dead-Letter Queue (DLQ) payloads.
- **Authentication & Role-Based Views:** Stateless JWT session management with protected routes and role-aware controls matching Spring Security RBAC policies.

## Architecture & Tech Stack

The frontend is designed with a **feature-sliced, unidirectional data flow** to keep high-frequency WebSocket updates isolated from the graph editing state.

| Layer | Technology / Approach |
| :--- | :--- |
| **Framework** | React + TypeScript |
| **Styling & UI** | Tailwind CSS (Dark, high-contrast observability theme) |
| **Graph Rendering** | Interactive DAG Canvas (Nodes, directed edges, auto-layout) |
| **Real-Time Transport** | WebSockets / Server-Sent Events (SSE) with auto-reconnect |
| **API & Auth** | REST client with JWT Bearer interceptors & token refresh |
| **State Management** | Normalized state maps for O(1) node status updates |
| **Build & Tooling** | Vite, ESLint, Docker |

## High-Level Data Flow

1. **Authoring & Pre-Flight Validation:** Users compose or AI-generate a workflow graph. The UI runs lightweight client-side cycle checks before submitting the DAG definition to the REST API.
2. **Submission & Subscription:** Once the backend persists the workflow and returns an `executionId`, the client opens a scoped WebSocket/SSE subscription.
3. **Live State Reconciliation:** Incoming task transition events update a normalized `Map<nodeId, TaskState>` in O(1) time, triggering targeted re-renders only for affected graph nodes rather than the entire canvas.
4. **Inspection & Recovery:** Selecting any node opens the execution drawer with logs, latency metrics, `traceId`, retry count, and DLQ inspection/re-queue controls.

## UI Engineering & Algorithmic Highlights

| Concept | Role in FlowForge Frontend |
| :--- | :--- |
| **Normalized State (`Map` / `Record`)** | Enables O(1) status updates during high-concurrency parallel bursts from distributed workers. |
| **Client-Side Cycle Detection (DFS)** | Gives instant visual feedback when a user attempts to draw a cyclic edge before hitting the API. |
| **Layered Topological Layout** | Automatically arranges nodes into clean horizontal/vertical ranks based on dependency depth. |
| **Event Throttling & Batching** | Buffers rapid SSE/WebSocket updates to maintain smooth 60fps canvas rendering. |
| **Optimistic UI & Rollback** | Reflects manual actions (pause, cancel, retry) immediately while reconciling with server acknowledgments. |

## Project Structure

```text
src/
├── api/            # REST client, JWT interceptors, WebSocket/SSE manager
├── components/     # Reusable UI primitives (badges, drawers, modals, loaders)
├── features/
│   ├── auth/       # Login, signup, protected route guards
│   ├── builder/    # DAG canvas, custom nodes/edges, client-side validation
│   ├── monitor/    # Live execution view, logs drawer, critical path overlay
│   └── ai/         # Prompt-to-DAG generator & failure explainer panel
├── store/          # Normalized workflow & live execution state
├── types/          # Shared TypeScript interfaces mirroring backend DTOs
└── utils/          # Graph layout helpers, DFS cycle check, formatters

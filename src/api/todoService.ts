const BASE_URL = "https://api.oluwasetemi.dev";

type RequestOptions = RequestInit & {
  headers?: Record<string, string>;
};

type FetchTasksParams = {
  page?: number | undefined;
  limit?: number | undefined;
  status?: string | undefined;
  priority?: string | undefined;
  search?: string | undefined;
  sort?: "ASC" | "DESC" | undefined;
};

type TaskPayload = {
  name: string;
  status: string;
  description?: string;
  priority?: "LOW" | "MEDIUM" | "HIGH";
  start?: string;
  end?: string;
};

type UpdatePayload = Partial<TaskPayload>;

/**
 * Generic request handler with error parsing
 */
const request = async (url: string, options: RequestOptions = {}) => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  // Handle 204 No Content
  if (response.status === 204) return { success: true };

  const data = await response.json();

  if (!response.ok) {
    const errorMessage =
      data?.message ||
      data?.error?.issues
        ?.map((i: { message: string }) => i.message)
        .join(", ") ||
      `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data;
};

// ─── TASKS ──────────────────────────────────────────────────────

/**
 * Fetch paginated tasks with optional filters
 * @param {Object} params - { page, limit, status, priority, search, sort }
 */
export const fetchTasks = async ({
  page = 1,
  limit = 10,
  status,
  priority,
  search,
  sort = "DESC",
}: FetchTasksParams = {}) => {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("limit", String(limit));
  params.set("sort", sort);
  if (status !== undefined) params.set("status", status);
  if (priority !== undefined) params.set("priority", priority);
  if (search !== undefined) params.set("search", search);

  return request(`/tasks?${params.toString()}`);
};

/**
 * Fetch all tasks (no pagination)
 */
export const fetchAllTasks = async () => {
  return request("/tasks?all=true");
};

/**
 * Fetch a single task by ID
 */
export const fetchTaskById = async (id: string) => {
  return request(`/tasks/${id}`);
};

/**
 * Create a new task
 * @param {Object} task - { name, status, description?, priority?, start?, end? }
 */
export const createTask = async (task: TaskPayload) => {
  return request("/tasks", {
    method: "POST",
    body: JSON.stringify(task),
  });
};

/**
 * Update a task
 * @param {string} id
 * @param {Object} updates
 */
export const updateTask = async (id: string, updates: UpdatePayload) => {
  return request(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
};

/**
 * Delete a task
 */
export const deleteTask = async (id: string) => {
  return request(`/tasks/${id}`, {
    method: "DELETE",
  });
};

/**
 * Fetch children of a task
 */
export const fetchTaskChildren = async (
  id: string,
  { page = 1, limit = 10 }: { page?: number; limit?: number } = {},
) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  return request(`/tasks/${id}/children?${params.toString()}`);
};

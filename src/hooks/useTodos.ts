import { ref, watch } from "vue";
import type { Ref } from "vue";
import { fetchTasks } from "../api/todoService";
import type { Todo } from "../App.vue";

type UseTodosParams = {
  page?: number;
  search?: string | undefined;
  status?: string | undefined;
  priority?: string | undefined;
};

export function useTodos(params: Ref<UseTodosParams>) {
  const todos = ref<Todo[]>([]);
  const loading = ref<boolean>(true);
  const error = ref<string | null>(null);
  const totalPages = ref<number>(1);

  async function getTodos() {
    loading.value = true;
    error.value = null;
    try {
      const { page, search, status, priority } = params.value;
      const result = await fetchTasks({ page, search, status, priority });
      const taskArray = result?.data || [];
      todos.value = taskArray;
      totalPages.value = result.meta?.totalPages || 1;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to load todos";
    } finally {
      loading.value = false;
    }
  }

  watch(params, getTodos, { immediate: true, deep: true });

  return { todos, loading, error, totalPages };
}

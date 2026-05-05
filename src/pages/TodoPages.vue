<template>
  <main class="w-full max-w-4xl mx-auto px-6 py-10 bg-white min-h-screen text-slate-900 shadow-lg">
    <h1 class="text-3xl font-bold mb-8 text-center text-gray-900">Todo List</h1>

    <!-- Add Todo Form -->
    <div class="bg-slate-50 p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
      <AddTodoForm :on-todo-created="handleTodoCreated" />
    </div>

    <!-- Loading and Error states -->
    <Loader v-if="loading" />
    <ErrorMessage v-else-if="error" :message="error" />

    <template v-else>
      <!-- Search and Filter Controls -->
      <div class="flex flex-col md:flex-grow gap-4 mb-6 controls-wrapper">
        <div class="flex-grow w-full">
          <SearchBar
            class="text-slate-900"
            :search-query="searchQuery"
            @update:search-query="searchQuery = $event"
          />
        </div>
        <div class="w-full md:w-auto">
          <FilterBar
            class="text-slate-900"
            :status-filter="statusFilter"
            :priority-filter="priorityFilter"
            @update:status-filter="statusFilter = $event"
            @update:priority-filter="priorityFilter = $event"
          />
        </div>
      </div>

      <TodoList :todos="filteredTodos" />

      <!-- Pagination -->
      <Pagination
        :current-page="currentPage"
        :total-pages="totalPages"
        @page-change="currentPage = $event"
      />
    </template>
  </main>
</template>

<script lang="ts">
import { defineComponent, ref, computed, watch, inject } from "vue";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../App.vue";
import Loader from "../components/Loader.vue";
import ErrorMessage from "../components/ErrorMessage.vue";
import SearchBar from "../components/SearchBar.vue";
import FilterBar from "../components/FilterBar.vue";
import Pagination from "../components/Pagination.vue";
import TodoList from "../components/TodoList.vue";
import AddTodoForm from "../components/AddTodoForm.vue";

export default defineComponent({
  name: "TodoPages",
  components: {
    Loader, ErrorMessage, SearchBar,
    FilterBar, Pagination, TodoList, AddTodoForm,
  },
  setup() {
    const currentPage = ref<number>(1);
    const searchQuery = ref<string>("");
    const statusFilter = ref<string>("all");
    const priorityFilter = ref<string>("all");

    const todos = inject<ReturnType<typeof ref<Todo[]>>>("todos", ref([]));
    const setTodos = inject<(val: Todo[] | ((prev: Todo[]) => Todo[])) => void>("setTodos", () => {});

    const todoParams = computed(() => ({
      page: currentPage.value,
      search: searchQuery.value,
      status:
        statusFilter.value === "completed"
          ? "DONE"
          : statusFilter.value === "not_completed"
          ? "TODO"
          : undefined,
      priority: priorityFilter.value !== "all" ? priorityFilter.value : undefined,
    }));

    const { todos: fetchedTodos, loading, error, totalPages } = useTodos(todoParams);

    watch(fetchedTodos, (newTodos) => {
      if (newTodos) setTodos(newTodos);
    });

    watch([searchQuery, statusFilter, priorityFilter], () => {
      currentPage.value = 1;
    });

    function handleTodoCreated(newTodo: Todo) {
      setTodos([newTodo, ...(todos.value ?? [])]);
    }

    const filteredTodos = computed(() => todos.value ?? []);

    return {
      currentPage, searchQuery, statusFilter, priorityFilter,
      loading, error, totalPages, filteredTodos, handleTodoCreated,
    };
  },
});
</script>
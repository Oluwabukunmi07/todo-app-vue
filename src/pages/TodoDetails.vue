<template>
  <main class="min-h-screen bg-slate-50 py-12 px-4">
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Error: {{ error }}</div>
    <div v-else-if="!todo">Todo not found</div>

    <div
      v-else
      class="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100"
    >
      <!-- Header Section -->
      <div class="bg-slate-900 p-8 text-white">
        <button
          @click="router.go(-1)"
          class="text-slate-400 hover:text-white mb-4 flex items-center gap-2 transition-colors"
        >
          ← Back to List
        </button>
        <h1 class="text-3xl font-bold">{{ todo.name }}</h1>
      </div>

      <!-- Content Section -->
      <div class="p-8 space-y-6">
        <div
          class="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-slate-100"
        >
          <!-- Status -->
          <div>
            <h3
              class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2"
            >
              Status
            </h3>
            <span
              :class="[
                'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ring-1 ring-inset',
                todo.status === 'DONE'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber-100 text-amber-700',
              ]"
            >
              <div
                :class="[
                  'w-1.5 h-1.5 rounded-full mr-2',
                  todo.status === 'DONE' ? 'bg-green-600' : 'bg-amber-600',
                ]"
              />
              {{ todo.status === "DONE" ? "Completed" : "Pending" }}
            </span>
          </div>

          <!-- Priority -->
          <div>
            <h3
              class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2"
            >
              Priority
            </h3>
            <span
              :class="[
                'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ring-1 ring-inset',
                todo.priority === 'HIGH'
                  ? 'bg-red-50 text-red-700 ring-red-600/20'
                  : todo.priority === 'MEDIUM'
                    ? 'bg-amber-50 text-amber-700 ring-amber-600/20'
                    : 'bg-blue-50 text-blue-700 ring-blue-600/20',
              ]"
            >
              {{ todo.priority || "MEDIUM" }}
            </span>
          </div>

          <!-- Created On -->
          <div>
            <h3
              class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2"
            >
              Created On
            </h3>
            <p
              class="text-sm font-medium text-slate-400 uppercase tracking-wider mb-2"
            >
              {{
                new Date(todo.createdAt || Date.now()).toLocaleString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              }}
            </p>
          </div>
        </div>

        <!-- Task ID -->
        <div>
          <h3
            class="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            Task ID
          </h3>
          <p
            class="text-slate-700 font-mono text-sm bg-slate-50 p-2 rounded border border-slate-100"
          >
            {{ todo.id }}
          </p>
        </div>

        <!-- Description -->
        <div v-if="todo.description">
          <h3
            class="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            Description
          </h3>
          <p class="text-slate-600 leading-relaxed">{{ todo.description }}</p>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="bg-slate-50 p-6 border-t border-slate-100 flex justify-end">
        <button
          @click="router.push('/')"
          class="bg-slate-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
        >
          Close Details
        </button>
      </div>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { fetchTaskById } from "../api/todoService";
import type { Todo } from "../App.vue";

type TodoDetails = Todo & {
  priority?: "LOW" | "MEDIUM" | "HIGH";
  description?: string;
  createdAt?: string;
};

export default defineComponent({
  name: "TodoDetails",
  setup() {
    const route = useRoute();
    const router = useRouter();

    const id = route.params["id"] as string;
    const todo = ref<TodoDetails | null>(null);
    const loading = ref<boolean>(true);
    const error = ref<string | null>(null);

    onMounted(async () => {
      if (!id) {
        error.value = "No task ID provided";
        loading.value = false;
        return;
      }
      try {
        loading.value = true;
        const result = await fetchTaskById(id);
        todo.value = result.data || result;
      } catch (err) {
        error.value =
          err instanceof Error ? err.message : "Failed to load task details";
      } finally {
        loading.value = false;
      }
    });

    return { todo, loading, error, router };
  },
});
</script>

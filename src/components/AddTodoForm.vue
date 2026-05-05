<template>
  <form
    @submit.prevent="handleSubmit"
    class="w-full transition-all duration-300"
  >
    <div class="flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <h3 class="text-xl font-bold text-slate-800">Create New Task</h3>
        <span
          class="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-md uppercase tracking-wider"
        >
          Quick Add
        </span>
      </div>

      <div class="relative flex flex-col gap-4 bg-white p-1 rounded-2xl">
        <!-- Main Title Input -->
        <div class="relative">
          <div
            class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
          >
            <svg
              class="h-5 w-5 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                :stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="What needs to be done today?"
            :value="title"
            @input="title = ($event.target as HTMLInputElement).value"
            @focus="isExpanded = true"
            :disabled="isSubmitting"
            required
            class="w-full pl-11 pr-4 py-4 bg-white border-2 border-slate-100 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
          />
        </div>

        <!-- Expanded Fields -->
        <div v-if="isExpanded" class="flex flex-col gap-4 px-1">
          <textarea
            placeholder="Add a description (optional)"
            :value="description"
            @input="description = ($event.target as HTMLTextAreaElement).value"
            :disabled="isSubmitting"
            class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all resize-none h-24"
          />

          <div
            class="flex flex-col sm:flex-row gap-4 justify-between items-center"
          >
            <div class="flex items-center gap-3 w-full sm:w-auto">
              <span class="text-sm font-medium text-slate-500">Priority:</span>
              <div class="flex gap-2">
                <button
                  v-for="p in ['LOW', 'MEDIUM', 'HIGH']"
                  :key="p"
                  type="button"
                  @click="priority = p as 'LOW' | 'MEDIUM' | 'HIGH'"
                  :class="[
                    'px-3 py-1.5 rounded-lg text-xs font-bold transition-all border',
                    priority === p
                      ? p === 'HIGH'
                        ? 'bg-red-100 text-red-700 border-red-200 ring-2 ring-red-500/20'
                        : p === 'MEDIUM'
                          ? 'bg-amber-100 text-amber-700 border-amber-200 ring-2 ring-amber-500/20'
                          : 'bg-green-100 text-green-700 border-green-200 ring-2 ring-green-500/20'
                      : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50',
                  ]"
                >
                  {{ p }}
                </button>
              </div>
            </div>

            <div class="flex gap-2 w-full sm:w-auto">
              <button
                type="button"
                @click="handleCancel"
                class="flex-1 sm:flex-none px-4 py-2 text-slate-500 font-medium hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="flex-1 sm:flex-none px-6 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:scale-95 disabled:opacity-50 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
              >
                <template v-if="isSubmitting">
                  <div
                    class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                  />
                  <span>Adding...</span>
                </template>
                <template v-else>Add Task</template>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Error Message -->
      <div
        v-if="error"
        class="flex items-center gap-2 text-red-600 text-sm font-medium bg-red-50 p-3 rounded-xl border border-red-100"
      >
        <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clip-rule="evenodd"
          />
        </svg>
        {{ error }}
      </div>
    </div>
  </form>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { PropType } from "vue";
import { createTask } from "../api/todoService";

type Task = {
  id: string;
  name: string;
  description?: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: string;
};

export default defineComponent({
  name: "AddTodoForm",
  props: {
    onTodoCreated: {
      type: Function as PropType<(newTodo: Task) => void>,
      required: true,
    },
  },
  setup(props) {
    const title = ref<string>("");
    const description = ref<string>("");
    const priority = ref<"LOW" | "MEDIUM" | "HIGH">("MEDIUM");
    const isSubmitting = ref<boolean>(false);
    const error = ref<string | null>(null);
    const isExpanded = ref<boolean>(false);

    async function handleSubmit() {
      if (!title.value.trim()) return;
      isSubmitting.value = true;
      error.value = null;
      try {
        const result = await createTask({
          name: title.value,
          description: description.value,
          priority: priority.value,
          status: "TODO",
        });
        const newTodo = result.data || result;
        title.value = "";
        description.value = "";
        priority.value = "MEDIUM";
        isExpanded.value = false;
        props.onTodoCreated(newTodo);
      } catch (err) {
        error.value = "Failed to add task. Please try again.";
        console.error(err);
      } finally {
        isSubmitting.value = false;
      }
    }

    function handleCancel() {
      isExpanded.value = false;
      title.value = "";
      description.value = "";
      priority.value = "MEDIUM";
    }

    return {
      title,
      description,
      priority,
      isSubmitting,
      error,
      isExpanded,
      handleSubmit,
      handleCancel,
    };
  },
});
</script>

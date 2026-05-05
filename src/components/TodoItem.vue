<template>
  <li
    class="border-b py-2 flex justify-between items-center bg-white text-slate-900"
  >
    <div class="flex items-center gap-3">
      <input
        type="checkbox"
        :checked="todo.status === 'DONE'"
        @change="handleToggle"
        :aria-label="`Mark task &quot;${todo.name}&quot; as ${todo.status === 'DONE' ? 'pending' : 'completed'}`"
        class="w-5 h-5 cursor-pointer accent-blue-600"
      />
      <span
        :class="
          todo.status === 'DONE' ? 'line-through text-gray-400' : 'font-medium'
        "
      >
        {{ todo.name }}
      </span>
      <p class="text-sm text-gray-500">
        Status: {{ todo.status === "DONE" ? "Completed" : "Pending" }}
      </p>
    </div>

    <div class="flex gap-4 items-center">
      <router-link
        :to="`/todo/${todo.id}`"
        class="text-blue-500 hover:text-blue-700"
      >
        View Details
      </router-link>

      <button
        @click="handleDelete"
        class="group flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white rounded-lg border border-red-100 transition-all shadow-sm active:scale-95"
      >
        <svg
          class="w-3.5 h-3.5 group-hover:animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
        Delete
      </button>
    </div>
  </li>
</template>

<script lang="ts">
import { defineComponent, inject } from "vue";
import type { PropType } from "vue";
import { deleteTask, updateTask } from "../api/todoService";

type Todo = {
  name: string;
  status: string;
  id: string;
};

export default defineComponent({
  name: "TodoItem",
  props: {
    todo: {
      type: Object as PropType<Todo>,
      required: true,
    },
  },
  setup(props) {
    const setTodos =
      inject<(updater: (prev: Todo[]) => Todo[]) => void>("setTodos");

    async function handleToggle() {
      try {
        const newStatus = props.todo.status === "DONE" ? "TODO" : "DONE";
        const payload = { name: props.todo.name, status: newStatus };
        const result = await updateTask(props.todo.id, payload);
        const updatedTodo = result.data || result;

        setTodos?.((prev: Todo[]) =>
          prev.map((t) => (t.id === props.todo.id ? updatedTodo : t)),
        );
      } catch (err) {
        console.error("Update failed:", err);
        alert("Could not update status. Please try again.");
      }
    }

    async function handleDelete() {
      if (window.confirm("Are you sure you want to delete this task?")) {
        try {
          await deleteTask(props.todo.id);
          setTodos?.((prev: Todo[]) =>
            prev.filter((t) => t.id !== props.todo.id),
          );
        } catch (err) {
          console.error("Delete failed", err);
          alert("Failed to delete the task. Please try again.");
        }
      }
    }

    return { handleToggle, handleDelete };
  },
});
</script>

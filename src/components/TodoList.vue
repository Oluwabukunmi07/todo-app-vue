<template>
  <ul
    class="mt-4 bg-white rounded-xl shadow-sm border border-slate-100 divide-y divide-slate-100 overflow-hidden"
  >
    <template v-if="todos.length > 0">
      <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />
    </template>
    <li v-else class="p-8 text-center text-gray-500 italic">
      No tasks found. Try adding some!
    </li>
  </ul>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";
import TodoItem from "./TodoItem.vue";
import type { Todo } from "../App.vue";

export default defineComponent({
  name: "TodoList",
  components: { TodoItem },
  props: {
    todos: {
      type: Array as PropType<Todo[]>,
      required: true,
    },
  },
});
</script>

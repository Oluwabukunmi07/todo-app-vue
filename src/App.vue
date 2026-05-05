<template>
  <div class="min-h-screen bg-gray-50 p-4">
    <router-view />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, provide } from "vue";

export type Todo = {
  id: string;
  name: string;
  status: string;
};

export default defineComponent({
  name: "App",
  setup() {
    const todos = ref<Todo[]>([]);
    const loading = ref<boolean>(false);

    provide("todos", todos);
    provide("loading", loading);
    provide("setTodos", (updater: Todo[] | ((prev: Todo[]) => Todo[])) => {
      if (typeof updater === "function") {
        todos.value = updater(todos.value);
      } else {
        todos.value = updater;
      }
    });
    provide("setLoading", (val: boolean) => {
      loading.value = val;
    });
  },
});
</script>

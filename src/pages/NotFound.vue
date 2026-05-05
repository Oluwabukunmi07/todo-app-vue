<template>
  <main
    class="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center"
  >
    <h1 class="text-9xl font-extrabold text-slate-200">404</h1>
    <div class="absolute">
      <h2 class="text-3xl font-bold text-slate-900 mb-2">Item Not Found</h2>
      <p class="text-slate-600 mb-8 max-w-sm">
        We couldn't find the task details you were looking for. It might have
        been deleted.
      </p>
      <router-link
        to="/"
        class="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg transition-all"
      >
        Return to Dashboard
      </router-link>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "NotFound",
});
</script>

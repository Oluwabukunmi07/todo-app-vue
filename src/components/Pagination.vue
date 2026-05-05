<template>
  <nav
    class="flex items-center justify-center gap-2 mt-10 mb-6"
    aria-label="Pagination"
  >
    <button
      @click="emit('page-change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="px-4 py-2 border rounded-lg bg-white text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
    >
      Previous
    </button>

    <div class="flex gap-1">
      <template v-for="(page, index) in pages" :key="index">
        <span
          v-if="page === '...'"
          class="w-10 h-10 flex items-center justify-center text-slate-400"
        >
          ...
        </span>
        <button
          v-else
          @click="emit('page-change', page)"
          :class="[
            'w-10 h-10 flex items-center justify-center border rounded-lg font-medium transition-all',
            currentPage === page
              ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105'
              : 'bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600',
          ]"
        >
          {{ page }}
        </button>
      </template>
    </div>

    <button
      @click="emit('page-change', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="px-4 py-2 border rounded-lg bg-white text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
    >
      Next
    </button>
  </nav>
</template>

<script lang="ts">
import { defineComponent, computed } from "vue";
import { getPageRange } from "../utils/pagination";

export default defineComponent({
  name: "Pagination",
  props: {
    totalPages: {
      type: Number,
      required: true,
    },
    currentPage: {
      type: Number,
      required: true,
    },
  },
  emits: ["page-change"],
  setup(props, { emit }) {
    const pages = computed(
      () =>
        getPageRange(props.currentPage, props.totalPages) as (number | "...")[],
    );

    return { pages, emit };
  },
});
</script>

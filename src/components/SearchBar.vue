<template>
  <div :class="`relative w-full ${className || ''}`">
    <!-- Search Icon -->
    <div
      class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
    >
      <svg
        class="h-5 w-5 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          :stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>

    <!-- Input Field -->
    <input
      type="text"
      placeholder="Search for a task..."
      :value="internalSearch"
      @input="onInput"
      class="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from "vue";

export default defineComponent({
  name: "SearchBar",
  props: {
    searchQuery: {
      type: String,
      required: true,
    },
    className: {
      type: String,
      default: "",
    },
  },
  emits: ["update:search-query"],
  setup(props, { emit }) {
    const internalSearch = ref(props.searchQuery);
    let timer: ReturnType<typeof setTimeout>;

    function onInput(e: Event) {
      internalSearch.value = (e.target as HTMLInputElement).value;
    }

    watch(internalSearch, (newVal) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        emit("update:search-query", newVal);
      }, 500);
    });

    return { internalSearch, onInput };
  },
});
</script>

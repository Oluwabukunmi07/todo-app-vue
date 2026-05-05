<template>
  <div :class="`flex flex-wrap items-center gap-4 ${className || ''}`">
    <!-- Status Filter -->
    <div class="flex items-center gap-2">
      <label
        for="status-filter"
        class="font-medium text-slate-700 whitespace-nowrap text-sm"
      >
        Status:
      </label>
      <select
        id="status-filter"
        :value="statusFilter"
        @change="
          emit(
            'update:status-filter',
            ($event.target as HTMLSelectElement).value,
          )
        "
        class="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm cursor-pointer"
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="not_completed">Pending</option>
      </select>
    </div>

    <!-- Priority Filter -->
    <div class="flex items-center gap-2">
      <label
        for="priority-filter"
        class="font-medium text-slate-700 whitespace-nowrap text-sm"
      >
        Priority:
      </label>
      <select
        id="priority-filter"
        :value="priorityFilter || 'all'"
        @change="
          emit(
            'update:priority-filter',
            ($event.target as HTMLSelectElement).value,
          )
        "
        class="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm cursor-pointer"
      >
        <option value="all">All</option>
        <option value="HIGH">High</option>
        <option value="MEDIUM">Medium</option>
        <option value="LOW">Low</option>
      </select>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "FilterBar",
  props: {
    statusFilter: {
      type: String,
      required: true,
    },
    priorityFilter: {
      type: String,
      default: null,
    },
    className: {
      type: String,
      default: "",
    },
  },
  emits: ["update:status-filter", "update:priority-filter"],
  setup(_, { emit }) {
    return { emit };
  },
});
</script>

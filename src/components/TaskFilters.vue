<script setup lang="ts">
import { STATUSES } from '@/constants/board';
import type { Status } from '@/types/board';
import { inputBase } from '@/utils/classes';

defineProps<{
  search: string;
  statusFilter: Status | '';
}>();

defineEmits<{
  'update:search': [value: string];
  'update:statusFilter': [value: Status | ''];
}>();
</script>

<template>
  <div class="flex flex-col sm:flex-row md:items-center gap-4 p-4">
    <div :class="[inputBase, 'flex items-center self-start']">
      <input
        id="text-search"
        aria-label="Search tasks"
        :value="search"
        @input="
          $emit('update:search', ($event.target as HTMLInputElement).value)
        "
        type="text"
        placeholder="Search tasks..."
        class="outline-none bg-transparent"
      />
      <button
        v-if="search"
        @click="$emit('update:search', '')"
        class="ml-auto pl-2 text-gray-400 hover:text-gray-600 cursor-pointer"
      >
        ×
      </button>
    </div>
    <div class="flex items-center gap-2 sm:pl-4">
      <label for="status-filter">Status:</label>
      <select
        id="status-filter"
        :value="statusFilter"
        @change="
          $emit(
            'update:statusFilter',
            ($event.target as HTMLSelectElement).value as Status | '',
          )
        "
        :class="inputBase"
      >
        <option value="">All</option>
        <option v-for="status in STATUSES" :key="status" :value="status">
          {{ status }}
        </option>
      </select>
    </div>
  </div>
</template>

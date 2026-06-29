<script setup lang="ts">
import { ref, computed } from 'vue';
import { useBoardStore } from '@/stores/board';
import type { Task, Status } from '@/types/board';
import { btnBase } from '@/utils/classes';
import Column from '@/components/Column.vue';
import TaskFilters from '@/components/TaskFilters.vue';
import TaskModal from '@/components/TaskModal.vue';

const store = useBoardStore();

const isModalOpen = ref(false);
const taskToEdit = ref<Task | undefined>(undefined);
const search = ref('');
const statusFilter = ref<Status | ''>('');

const visibleColumns = computed(() =>
  store.boardColumns.filter(
    (column) => !statusFilter.value || column.title === statusFilter.value,
  ),
);

function openModal(task?: Task) {
  taskToEdit.value = task;
  isModalOpen.value = true;
}
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-center p-8">Task Board</h1>
    <div class="flex justify-end px-4">
      <button
        @click="openModal()"
        :class="[btnBase, 'bg-green-700 text-white hover:bg-green-800']"
      >
        + New Task
      </button>
    </div>

    <TaskFilters v-model:search="search" v-model:statusFilter="statusFilter" />

    <div class="flex overflow-x-auto snap-x snap-mandatory gap-4 p-4">
      <Column
        v-for="col in visibleColumns"
        :key="col.title"
        :column="col"
        :search="search"
        @edit="openModal"
      />
    </div>

    <TaskModal v-model="isModalOpen" :task="taskToEdit" />
  </div>
</template>

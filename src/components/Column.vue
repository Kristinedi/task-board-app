<script setup lang="ts">
import { computed } from 'vue';
import { VueDraggable, type DraggableEvent } from 'vue-draggable-plus';
import type { BoardColumn, Task } from '@/types/board';
import TaskCard from '@/components/TaskCard.vue';

const props = defineProps<{
  column: BoardColumn;
  search?: string;
}>();

const emit = defineEmits<{ edit: [task: Task] }>();

const visibleCount = computed(
  () => props.column.tasks.filter(isTaskVisible).length,
);

function isTaskVisible(task: Task) {
  if (!props.search) return true;

  const searchTerm = props.search.toLowerCase();

  return (
    task.title.toLowerCase().includes(searchTerm) ||
    task.description?.toLowerCase().includes(searchTerm)
  );
}

function onAdd({ newIndex }: DraggableEvent) {
  if (newIndex == null) return;

  const task = props.column.tasks[newIndex];

  if (!task) return;

  task.status = props.column.title;
  task.updatedAt = new Date().toISOString();
}
</script>

<template>
  <div
    class="snap-center shrink-0 flex flex-col bg-gray-100 rounded-xl p-4 w-[80vw] lg:w-80"
  >
    <h2 class="font-semibold text-base uppercase pb-4">
      {{ column.title }} ({{ visibleCount }})
    </h2>
    <VueDraggable
      v-model="column.tasks"
      group="tasks"
      class="flex flex-col gap-3 flex-1 min-h-10"
      @add="onAdd"
    >
      <div
        v-for="task in column.tasks"
        v-show="isTaskVisible(task)"
        :key="task.id"
      >
        <TaskCard :task="task" @edit="emit('edit', $event)" />
      </div>
    </VueDraggable>
  </div>
</template>

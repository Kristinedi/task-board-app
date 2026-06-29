<script setup lang="ts">
import { ref } from 'vue';
import { useBoardStore } from '@/stores/board';
import type { Task } from '@/types/board';
import DeleteModal from '@/components/DeleteModal.vue';

const props = defineProps<{ task: Task }>();
const emit = defineEmits<{ edit: [task: Task] }>();
const store = useBoardStore();
const deleteModalRef = ref<{ open: () => void } | null>(null);

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-GB');
}
</script>

<template>
  <div
    class="bg-white rounded-lg shadow-sm p-3 flex flex-col gap-2 cursor-grab active:cursor-grabbing"
  >
    <div class="flex items-start justify-between gap-2">
      <span class="text-base">{{ props.task.title }}</span>
      <div class="flex gap-1 shrink-0">
        <button
          class="text-gray-400 hover:text-blue-500 text-sm px-1 cursor-pointer"
          @click="emit('edit', props.task)"
        >
          Edit
        </button>
        <button
          class="text-gray-400 hover:text-red-500 text-sm px-1 cursor-pointer"
          @click="deleteModalRef?.open()"
        >
          Delete
        </button>
      </div>
    </div>
    <p v-if="props.task.description" class="text-sm text-gray-500 whitespace-pre-wrap">
      {{ props.task.description }}
    </p>
    <div class="flex items-center text-xs text-gray-400">
      <p>Created: {{ formatDate(props.task.createdAt) }}</p>
      <template v-if="props.task.updatedAt">
        <span class="mx-2">·</span>
        <p>Updated: {{ formatDate(props.task.updatedAt) }}</p>
      </template>
    </div>
  </div>

  <DeleteModal ref="deleteModalRef" @delete="store.deleteTask(props.task.id)" />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useBoardStore } from '@/stores/board';
import { STATUSES } from '@/constants/board';
import type { Task, Status } from '@/types/board';
import { btnBase, btnTransparent, inputModal } from '@/utils/classes';

const props = defineProps<{
  modelValue: boolean;
  task?: Task;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const store = useBoardStore();

const dialogRef = ref<HTMLDialogElement | null>(null);
const title = ref('');
const description = ref('');
const selectedStatus = ref<Status>(STATUSES[0]);

watch(
  () => props.modelValue,
  (isOpen) => {
    if (!isOpen) {
      dialogRef.value?.close();
      return;
    }

    if (props.task) {
      title.value = props.task.title;
      description.value = props.task.description ?? '';
      selectedStatus.value = props.task.status;
    }

    dialogRef.value?.showModal();
  },
);

function close() {
  resetForm();
  emit('update:modelValue', false);
}

function submit() {
  const trimmedTitle = title.value.trim();

  if (!trimmedTitle) return;

  const trimmedDescription = description.value.trim() || undefined;

  if (props.task) {
    store.editTask(
      props.task.id,
      selectedStatus.value,
      trimmedTitle,
      trimmedDescription,
    );

    return close();
  }

  store.addTask(selectedStatus.value, trimmedTitle, trimmedDescription);
  close();
}

function resetForm() {
  title.value = '';
  description.value = '';
  selectedStatus.value = STATUSES[0];
}
</script>

<template>
  <dialog
    ref="dialogRef"
    class="m-auto rounded-xl shadow-xl w-[calc(100%-2rem)] max-w-md backdrop:bg-black/40"
    @close="close"
  >
    <div class="p-6">
      <h2 class="text-lg font-semibold mb-4">
        {{ task ? 'Edit Task' : 'New Task' }}
      </h2>
      <form @submit.prevent="submit" class="flex flex-col gap-4 text-sm">
        <div class="flex flex-col gap-1">
          <label for="task-title">Title</label>
          <input
            id="task-title"
            v-model="title"
            type="text"
            placeholder="Task title"
            :class="inputModal"
            required
          />
        </div>
        <div class="flex flex-col gap-1">
          <label for="task-description">Description (optional)</label>
          <textarea
            id="task-description"
            v-model="description"
            placeholder="Add text here..."
            rows="3"
            :class="inputModal"
          />
        </div>
        <div class="flex flex-col gap-1">
          <label for="task-status">Status</label>
          <select id="task-status" v-model="selectedStatus" :class="inputModal">
            <option v-for="status in STATUSES" :key="status" :value="status">
              {{ status }}
            </option>
          </select>
        </div>
        <div class="flex justify-end gap-2 mt-2">
          <button
            type="button"
            @click="close"
            :class="btnTransparent"
          >
            Cancel
          </button>
          <button
            type="submit"
            :class="[btnBase, 'bg-blue-500 text-white hover:bg-blue-600']"
          >
            {{ task ? 'Save' : 'Add Task' }}
          </button>
        </div>
      </form>
    </div>
  </dialog>
</template>

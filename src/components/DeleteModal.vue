<script setup lang="ts">
import { ref } from 'vue';
import { btnBase, btnTransparent } from '@/utils/classes';

const emit = defineEmits<{ delete: [] }>();
const confirmDeleteRef = ref<HTMLDialogElement | null>(null);

function onBackdropClick(e: MouseEvent) {
  if (e.target === confirmDeleteRef.value) close();
}

function open() {
  confirmDeleteRef.value?.showModal();
}

function close() {
  confirmDeleteRef.value?.close();
}

defineExpose({ open });
</script>

<template>
  <dialog
    ref="confirmDeleteRef"
    class="m-auto rounded-xl shadow-xl p-6 backdrop:bg-black/40"
    @close="close"
    @click="onBackdropClick"
  >
    <p class="mb-4">Do you want to delete this task?</p>
    <div class="flex gap-2 justify-end">
      <button @click="close" :class="btnTransparent">Cancel</button>
      <button
        @click="emit('delete')"
        :class="[btnBase, 'bg-red-600 text-white hover:bg-red-700']"
      >
        Delete
      </button>
    </div>
  </dialog>
</template>

import { defineStore } from 'pinia';
import { ref, watchEffect } from 'vue';
import type { Task, BoardColumn, Status } from '@/types/board';
import { STORAGE_KEY, STATUSES } from '@/constants/board';

function loadFromStorage(): BoardColumn[] {
  const columns: BoardColumn[] = STATUSES.map((title) => ({
    title,
    tasks: [],
  }));

  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) return columns;

  const tasks: Task[] = JSON.parse(savedTasks);

  tasks.forEach((task) => {
    columns.find((c) => c.title === task.status)?.tasks.push(task);
  });

  return columns;
}

export const useBoardStore = defineStore('board', () => {
  const boardColumns = ref<BoardColumn[]>(loadFromStorage());

  function addTask(status: Status, title: string, description?: string) {
    const column = boardColumns.value.find((c) => c.title === status);

    if (!column) return;

    column.tasks.push({
      id: crypto.randomUUID(),
      title,
      description,
      status,
      createdAt: new Date().toISOString(),
    });
  }

  function editTask(
    taskId: string,
    status: Status,
    title: string,
    description?: string,
  ) {
    const fromColumn = boardColumns.value.find((c) =>
      c.tasks.some((t) => t.id === taskId),
    );

    if (!fromColumn) return;

    const task = fromColumn.tasks.find((t) => t.id === taskId)!;

    if (fromColumn.title !== status) {
      moveTask(taskId, fromColumn.title, status);
    }

    task.title = title;
    task.description = description;
    task.updatedAt = new Date().toISOString();
  }

  function moveTask(taskId: string, fromStatus: Status, toStatus: Status) {
    const fromColumn = boardColumns.value.find((s) => s.title === fromStatus);
    const toColumn = boardColumns.value.find((s) => s.title === toStatus);

    if (!fromColumn || !toColumn) return;

    const taskIndex = fromColumn.tasks.findIndex((t) => t.id === taskId);

    if (taskIndex === -1) return;

    const [task] = fromColumn.tasks.splice(taskIndex, 1) as [Task];

    task.status = toColumn.title;
    task.updatedAt = new Date().toISOString();
    toColumn.tasks.push(task);
  }

  function deleteTask(taskId: string) {
    for (const column of boardColumns.value) {
      const taskIndex = column.tasks.findIndex((t) => t.id === taskId);

      if (taskIndex !== -1) {
        column.tasks.splice(taskIndex, 1);

        return;
      }
    }
  }

  watchEffect(() => {
    const tasks = boardColumns.value.flatMap((c) => c.tasks);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  });

  return { boardColumns, addTask, editTask, deleteTask };
});

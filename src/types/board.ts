import { STATUSES } from '@/constants/board';

export type Status = (typeof STATUSES)[number];

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  createdAt: string;
  updatedAt?: string;
}

export interface BoardColumn {
  title: Status;
  tasks: Task[];
}

import type { LocalDate } from '@/core/dates';

export type Task = {
  id: string;
  parentId: string | null;
  title: string;
  notes: string;
  localDate: LocalDate | null;
  position: number;
  completedAt: string | null;
};

export type TaskWithProgress = Task & { subDone: number; subTotal: number };

/** Top-level tasks with their subtask counts, in the order the person arranged them. */
export function withProgress(tasks: readonly Task[]): TaskWithProgress[] {
  return tasks
    .filter((t) => t.parentId === null)
    .sort((a, b) => a.position - b.position || a.id.localeCompare(b.id))
    .map((t) => {
      const subs = tasks.filter((s) => s.parentId === t.id);
      return { ...t, subDone: subs.filter((s) => s.completedAt !== null).length, subTotal: subs.length };
    });
}

export function progressLabel(task: TaskWithProgress): string {
  return task.subTotal > 0 ? `${task.subDone} de ${task.subTotal}` : '';
}

export function cleanTitle(raw: string): string | null {
  const title = raw.replace(/\s+/g, ' ').trim();
  return title.length > 0 ? title.slice(0, 200) : null;
}

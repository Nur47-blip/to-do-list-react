export function createTask(label, isCompleted = false) {
  return {
    id: crypto.randomUUID(),
    label,
    isCompleted,
  };
}

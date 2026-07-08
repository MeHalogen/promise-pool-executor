export interface PoolOptions {
  concurrency?: number;
}

export async function promisePool<T>(
  tasks: Array<() => Promise<T>>,
  options: PoolOptions = {}
): Promise<T[]> {
  const limit = options.concurrency ?? 2;
  const results: T[] = new Array(tasks.length);
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (nextIndex < tasks.length) {
      const index = nextIndex++;
      const task = tasks[index]!;
      results[index] = await task();
    }
  }

  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}

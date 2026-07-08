import { describe, it, expect } from 'vitest';
import { promisePool } from '../src/index.js';

describe('promise-pool-executor', () => {
  it('should run tasks in pool limits', async () => {
    let active = 0;
    let maxActive = 0;
    
    const task = async () => {
      active++;
      maxActive = Math.max(maxActive, active);
      await new Promise(res => setTimeout(res, 20));
      active--;
      return 'ok';
    };

    const tasks = Array.from({ length: 5 }, () => task);
    const results = await promisePool(tasks, { concurrency: 2 });
    
    expect(results).toEqual(['ok', 'ok', 'ok', 'ok', 'ok']);
    expect(maxActive).toBeLessThanOrEqual(2);
  });
});

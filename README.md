# promise-pool-executor

Type-safe async execution pool with dynamic concurrency limits.

## Usage

```ts
import { promisePool } from 'promise-pool-executor';

const results = await promisePool([
  () => fetch('https://api.com/1'),
  () => fetch('https://api.com/2')
], { concurrency: 2 });
```

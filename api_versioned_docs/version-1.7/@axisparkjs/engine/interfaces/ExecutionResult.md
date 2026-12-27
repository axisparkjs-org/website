# Interface: ExecutionResult

The result of an execution of the `ExecutionEngine`, returned by `execute()` and given to the `ExecutionInstrumentation`.

## Properties

### cacheHit

> **cacheHit**: `boolean`

Whether the result came from the cache and the handler was not invoked.

***

### error?

> `optional` **error?**: `Error`

The error of the execution, also when a catch step handled it (`context.error`).

***

### outcome

> **outcome**: [`ExecutionOutcome`](../type-aliases/ExecutionOutcome.md)

How the execution ended.

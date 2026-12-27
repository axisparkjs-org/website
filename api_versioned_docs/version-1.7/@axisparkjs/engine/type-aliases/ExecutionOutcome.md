# Type Alias: ExecutionOutcome

> **ExecutionOutcome** = `"success"` \| `"error"` \| `"timeout"` \| `"aborted"`

How an execution ended:
- `success`: the handler (or the cache) returned a result and no error was raised.
- `error`: the handler or a step failed, whether a catch step handled the error or not.
- `timeout`: the execution was aborted with an `ExecutionTimeoutError` because it exceeded its timeout.
- `aborted`: the client stopped waiting and the handler failed because of the abort, so the catch steps were skipped.

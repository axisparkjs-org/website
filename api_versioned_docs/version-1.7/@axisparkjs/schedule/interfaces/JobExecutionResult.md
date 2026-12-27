# Interface: JobExecutionResult

The result of an occurrence of a job, given to the `JobInstrumentation`.

## Properties

### error?

> `optional` **error?**: `Error`

The error of the job, when the outcome is `failed`, or of the lock store, when the skip reason is `lock_error`.

***

### outcome

> **outcome**: [`JobOutcome`](../type-aliases/JobOutcome.md)

How the occurrence ended.

***

### skipReason?

> `optional` **skipReason?**: [`JobSkipReason`](../type-aliases/JobSkipReason.md)

Why the occurrence was skipped, when the outcome is `skipped`.

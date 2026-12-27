# Type Alias: JobOutcome

> **JobOutcome** = `"executed"` \| `"skipped"` \| `"failed"`

How an occurrence of a job ended:
- `executed`: the job ran and ended without errors.
- `skipped`: the job did not run, because it is exclusive and this instance did not get its lock (see `JobSkipReason`).
- `failed`: the job ran and threw an error, or it could not run, such as an exclusive job without a lock store.

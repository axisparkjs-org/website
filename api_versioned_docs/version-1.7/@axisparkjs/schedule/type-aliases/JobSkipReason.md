# Type Alias: JobSkipReason

> **JobSkipReason** = `"locked"` \| `"lock_error"`

Why an occurrence of an exclusive job was skipped: another instance holds its lock (`locked`), or the lock store failed (`lock_error`).

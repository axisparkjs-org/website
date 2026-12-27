# Variable: TelemetryMetrics

> `const` **TelemetryMetrics**: `object`

The names of the metrics recorded by the `TelemetryPlugin`.

## Type Declaration

### CACHE\_REQUESTS

> `readonly` **CACHE\_REQUESTS**: `"axispark.cache.requests"` = `'axispark.cache.requests'`

Counter of the requests of the cached handlers, by `outcome` (`hit` or `miss`).

### EXECUTION\_DURATION

> `readonly` **EXECUTION\_DURATION**: `"axispark.execution.duration"` = `'axispark.execution.duration'`

Histogram (s) of the executions of the handlers of every transport.

### HEALTH\_STATUS

> `readonly` **HEALTH\_STATUS**: `"axispark.health.status"` = `'axispark.health.status'`

Gauge of the last result of each health check: `1` (up) or `0` (down).

### HTTP\_SERVER\_REQUEST\_DURATION

> `readonly` **HTTP\_SERVER\_REQUEST\_DURATION**: `"http.server.request.duration"` = `'http.server.request.duration'`

Histogram (s) of the HTTP requests, from the host and version matching to the end of the response.

### JOB\_DURATION

> `readonly` **JOB\_DURATION**: `"axispark.job.duration"` = `'axispark.job.duration'`

Histogram (s) of the occurrences of the scheduled jobs.

### JOB\_EXECUTIONS

> `readonly` **JOB\_EXECUTIONS**: `"axispark.job.executions"` = `'axispark.job.executions'`

Counter of the occurrences of the scheduled jobs, by `outcome`.

### JOB\_LOCK\_LOST

> `readonly` **JOB\_LOCK\_LOST**: `"axispark.job.lock_lost"` = `'axispark.job.lock_lost'`

Counter of the `no-overlap` jobs that lost their lock while they ran.

### JOB\_MISSED

> `readonly` **JOB\_MISSED**: `"axispark.job.missed"` = `'axispark.job.missed'`

Counter of the jobs rescheduled because their executions were missed.

### RATE\_LIMIT\_REJECTIONS

> `readonly` **RATE\_LIMIT\_REJECTIONS**: `"axispark.rate_limit.rejections"` = `'axispark.rate_limit.rejections'`

Counter of the requests rejected by the rate limits.

### STORE\_OPERATION\_DURATION

> `readonly` **STORE\_OPERATION\_DURATION**: `"axispark.store.operation.duration"` = `'axispark.store.operation.duration'`

Histogram (s) of the operations of the stores instrumented with `StoreTelemetry.instrument()`.

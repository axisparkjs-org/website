# Class: JobTelemetry

Observes the occurrences of the scheduled jobs. Each occurrence starts a new root span, named `job <name>`, and is recorded in the
`axispark.job.duration` histogram and the `axispark.job.executions` counter, with its outcome and skip reason. The missed executions and
the lost locks are counted in `axispark.job.missed` and `axispark.job.lock_lost`.

Seeing which instance ran each occurrence needs `service.instance.id` in the `Resource` of the SDK.

## Implements

- [`JobInstrumentation`](../../schedule/interfaces/JobInstrumentation.md)

## Constructors

### Constructor

> **new JobTelemetry**(`signals`): `JobTelemetry`

#### Parameters

##### signals

[`TelemetrySignals`](TelemetrySignals.md)

#### Returns

`JobTelemetry`

## Methods

### lockLost()

> **lockLost**(`job`): `void`

Called when a `no-overlap` job loses its lock while it runs. It must not throw.

#### Parameters

##### job

[`JobDefinition`](../../schedule/classes/JobDefinition.md)

#### Returns

`void`

#### Implementation of

[`JobInstrumentation`](../../schedule/interfaces/JobInstrumentation.md).[`lockLost`](../../schedule/interfaces/JobInstrumentation.md#locklost)

***

### missed()

> **missed**(`job`): `void`

Called when the executions missed since `since` are skipped and the job is rescheduled, for example because the previous execution
took longer than the time to the next one. It must not throw.

#### Parameters

##### job

[`JobDefinition`](../../schedule/classes/JobDefinition.md)

#### Returns

`void`

#### Implementation of

[`JobInstrumentation`](../../schedule/interfaces/JobInstrumentation.md).[`missed`](../../schedule/interfaces/JobInstrumentation.md#missed)

***

### wrap()

> **wrap**(`job`, `_scheduledAt`, `next`): `Promise`\<`void`\>

Runs an occurrence of a job, including the lock of the exclusive jobs. It must call `next` once and wait for it.

#### Parameters

##### job

[`JobDefinition`](../../schedule/classes/JobDefinition.md)

The job.

##### \_scheduledAt

`Date`

The scheduled time of the occurrence.

##### next

() => `Promise`\<[`JobExecutionResult`](../../schedule/interfaces/JobExecutionResult.md)\>

Runs the occurrence. It resolves with its result when it ends, and never rejects: the errors of the job are results.

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`JobInstrumentation`](../../schedule/interfaces/JobInstrumentation.md).[`wrap`](../../schedule/interfaces/JobInstrumentation.md#wrap)

# Interface: JobInstrumentation

A hook that observes the occurrences of the scheduled jobs. Register it with `SchedulerRunner.registerInstrumentation()`. The
`TelemetryPlugin` of `@axisparkjs/telemetry` implements it with OpenTelemetry.

## Methods

### lockLost()?

> `optional` **lockLost**(`job`): `void`

Called when a `no-overlap` job loses its lock while it runs. It must not throw.

#### Parameters

##### job

[`JobDefinition`](../classes/JobDefinition.md)

#### Returns

`void`

***

### missed()?

> `optional` **missed**(`job`, `since`): `void`

Called when the executions missed since `since` are skipped and the job is rescheduled, for example because the previous execution
took longer than the time to the next one. It must not throw.

#### Parameters

##### job

[`JobDefinition`](../classes/JobDefinition.md)

##### since

`Date`

#### Returns

`void`

***

### wrap()

> **wrap**(`job`, `scheduledAt`, `next`): `Promise`\<`void`\>

Runs an occurrence of a job, including the lock of the exclusive jobs. It must call `next` once and wait for it.

#### Parameters

##### job

[`JobDefinition`](../classes/JobDefinition.md)

The job.

##### scheduledAt

`Date`

The scheduled time of the occurrence.

##### next

() => `Promise`\<[`JobExecutionResult`](JobExecutionResult.md)\>

Runs the occurrence. It resolves with its result when it ends, and never rejects: the errors of the job are results.

#### Returns

`Promise`\<`void`\>

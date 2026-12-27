# Interface: ExecutionInstrumentation

A hook that observes every execution of the `ExecutionEngine`: the handlers of every transport (HTTP, WebSocket, MCP…). Register it with
`ExecutionEngine.registerInstrumentation()`. The `TelemetryPlugin` of `@axisparkjs/telemetry` implements it with OpenTelemetry.

The hook wraps the execution instead of being notified when it starts and ends, so it can run the execution inside its own context,
and the work started by the handler (such as the spans of the database queries) belongs to the execution.

## Methods

### wrap()

> **wrap**(`context`, `next`): `Promise`\<`void`\>

Runs the execution. It must call `next` once and wait for it.

#### Parameters

##### context

[`ExecutionContext`](ExecutionContext.md)

The execution context, with the target and the property key of the handler.

##### next

() => `Promise`\<[`ExecutionResult`](ExecutionResult.md)\>

Runs the execution. It resolves with the result of the execution when it ends, and rejects when the execution fails
outside the handler and its steps, such as an after step that throws or a response that can not be sent. The error is thrown by
`ExecutionEngine.execute()` also when the hook does not propagate it.

#### Returns

`Promise`\<`void`\>

# Interface: HttpInstrumentation

A hook that observes every HTTP request handled by the `HttpEngine`. Register it with `HttpEngine.registerInstrumentation()`. The
`TelemetryPlugin` of `@axisparkjs/telemetry` implements it with OpenTelemetry.

It wraps the whole request, not only the execution: it starts before the host and version matching, so the trace context of the request
can be extracted first, and it ends after the `500` that the `HttpEngine` answers when sending the response fails, so that response is
observed too. The status code of the response is `context.response.statusCode` when `next` resolves.

## Methods

### wrap()

> **wrap**(`context`, `next`): `Promise`\<`void`\>

Runs the request. It must call `next` once and wait for it.

#### Parameters

##### context

[`HttpInstrumentationContext`](../type-aliases/HttpInstrumentationContext.md)

The context of the request. `next` fills it with the chosen route and the handler before it runs the execution.

##### next

() => `Promise`\<[`ExecutionResult`](../../engine/interfaces/ExecutionResult.md)\>

Runs the request. It resolves with the result of the execution, which is `error` (or `aborted` when the client
disconnected) when sending the response fails. It rejects when the request fails before the execution, such as an error of the host
or version matching. The error is thrown by `HttpEngine.execute()` also when the hook does not propagate it.

#### Returns

`Promise`\<`void`\>

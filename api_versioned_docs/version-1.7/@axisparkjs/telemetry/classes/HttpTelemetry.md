# Class: HttpTelemetry

Observes every HTTP request of the `HttpEngine`:
- It extracts the trace context of the request (`traceparent` / `tracestate`) with the configured propagator before the host and version
  matching, and runs the request inside it, so the span of the request continues the trace of the caller.
- It records the `http.server.request.duration` histogram with the template of the route and the status code, including the `500`
  answered by the `HttpEngine` when sending the response fails.
- It ends the span created by the `ExecutionTelemetry`. Only `5xx` responses and timeouts mark it as an error: the `4xx` responses are
  expected, and the aborted requests (the client disconnected) are not errors, and have no meaningful status code.

## Implements

- [`HttpInstrumentation`](../../http/interfaces/HttpInstrumentation.md)

## Constructors

### Constructor

> **new HttpTelemetry**(`signals`, `requests`): `HttpTelemetry`

#### Parameters

##### signals

[`TelemetrySignals`](TelemetrySignals.md)

##### requests

[`HttpRequestStates`](HttpRequestStates.md)

#### Returns

`HttpTelemetry`

## Methods

### wrap()

> **wrap**(`context`, `next`): `Promise`\<`void`\>

Runs the request. It must call `next` once and wait for it.

#### Parameters

##### context

[`HttpInstrumentationContext`](../../http/type-aliases/HttpInstrumentationContext.md)

The context of the request. `next` fills it with the chosen route and the handler before it runs the execution.

##### next

() => `Promise`\<[`ExecutionResult`](../../engine/interfaces/ExecutionResult.md)\>

Runs the request. It resolves with the result of the execution, which is `error` (or `aborted` when the client
disconnected) when sending the response fails. It rejects when the request fails before the execution, such as an error of the host
or version matching. The error is thrown by `HttpEngine.execute()` also when the hook does not propagate it.

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`HttpInstrumentation`](../../http/interfaces/HttpInstrumentation.md).[`wrap`](../../http/interfaces/HttpInstrumentation.md#wrap)

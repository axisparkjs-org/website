# Class: ExecutionTelemetry

Observes every execution of the `ExecutionEngine`: it records the `axispark.execution.duration` histogram and runs the execution inside
its span, so the spans created by the handler are its children.

- HTTP: the span is named `<METHOD> <route>` with the template of the route, and starts when the request started. It is ended by the
  `HttpTelemetry`, after the response is sent.
- WebSocket: the span is named with the registered event, or its pattern for regex events, never with the received event.
- MCP: the span is named `<capability> <name>`, with the URI template of the resources, never the requested URI.
- GraphQL: the span is named `<operation type> <Type>.<field>`, with the type and the name of the operation. The root fields are
  `SERVER` spans, and the fields of the object types (`@ResolveField()`) are `INTERNAL` spans.
- gRPC: the span is named `<package.Service>/<Method>`, with the `rpc.*` attributes and the status code of the call.
- Other transports: the span is named `Class.method`.

## Implements

- [`ExecutionInstrumentation`](../../engine/interfaces/ExecutionInstrumentation.md)

## Constructors

### Constructor

> **new ExecutionTelemetry**(`signals`, `httpRequests`): `ExecutionTelemetry`

#### Parameters

##### signals

[`TelemetrySignals`](TelemetrySignals.md)

##### httpRequests

[`HttpRequestStates`](HttpRequestStates.md)

#### Returns

`ExecutionTelemetry`

## Methods

### wrap()

> **wrap**(`context`, `next`): `Promise`\<`void`\>

Runs the execution. It must call `next` once and wait for it.

#### Parameters

##### context

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

The execution context, with the target and the property key of the handler.

##### next

() => `Promise`\<[`ExecutionResult`](../../engine/interfaces/ExecutionResult.md)\>

Runs the execution. It resolves with the result of the execution when it ends, and rejects when the execution fails
outside the handler and its steps, such as an after step that throws or a response that can not be sent. The error is thrown by
`ExecutionEngine.execute()` also when the hook does not propagate it.

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`ExecutionInstrumentation`](../../engine/interfaces/ExecutionInstrumentation.md).[`wrap`](../../engine/interfaces/ExecutionInstrumentation.md#wrap)

# Interface: RateLimitInstrumentation

A hook that observes the requests rejected by the rate limits of every transport (`RateLimitGuard` for HTTP, `WsRateLimitGuard` for
WebSocket). Register it with `RateLimitProcessor.registerInstrumentation()`. The `TelemetryPlugin` of `@axisparkjs/telemetry` implements
it with OpenTelemetry.

## Methods

### rejected()

> **rejected**(`context`, `decision`): `void`

Called when the rate limit rejects a request (`decision.allowed` is `false`). It must not throw, and it is not awaited.

#### Parameters

##### context

[`ExecutionContext`](ExecutionContext.md)

The execution context of the request, with the transport and the handler.

##### decision

`RateLimitDecision`

The decision of the store.

#### Returns

`void`

# Class: RateLimitTelemetry

Counts the requests rejected by the rate limits of every transport in the `axispark.rate_limit.rejections` counter.

## Implements

- [`RateLimitInstrumentation`](../../engine/interfaces/RateLimitInstrumentation.md)

## Constructors

### Constructor

> **new RateLimitTelemetry**(`signals`): `RateLimitTelemetry`

#### Parameters

##### signals

[`TelemetrySignals`](TelemetrySignals.md)

#### Returns

`RateLimitTelemetry`

## Methods

### rejected()

> **rejected**(`context`): `void`

Called when the rate limit rejects a request (`decision.allowed` is `false`). It must not throw, and it is not awaited.

#### Parameters

##### context

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

The execution context of the request, with the transport and the handler.

#### Returns

`void`

#### Implementation of

[`RateLimitInstrumentation`](../../engine/interfaces/RateLimitInstrumentation.md).[`rejected`](../../engine/interfaces/RateLimitInstrumentation.md#rejected)

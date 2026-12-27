# Class: CacheTelemetry

Counts the requests of the handlers cached with `@Cache()` in the `axispark.cache.requests` counter, by `outcome` (`hit` or `miss`).

## Implements

- [`CacheInstrumentation`](../../engine/interfaces/CacheInstrumentation.md)

## Constructors

### Constructor

> **new CacheTelemetry**(`signals`): `CacheTelemetry`

#### Parameters

##### signals

[`TelemetrySignals`](TelemetrySignals.md)

#### Returns

`CacheTelemetry`

## Methods

### request()

> **request**(`context`, `outcome`): `void`

Called once for each request of a cached handler whose key is resolved. It must not throw, and it is not awaited.
- `hit`: the result was read from the store, or shared by a request of the same key that was already invoking the handler, so the
  handler was not invoked.
- `miss`: the handler was invoked, because the result was not cached or the store failed.

#### Parameters

##### context

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

The execution context of the request, with the transport and the handler.

##### outcome

[`CacheOutcome`](../../engine/type-aliases/CacheOutcome.md)

Whether the result came from the cache.

#### Returns

`void`

#### Implementation of

[`CacheInstrumentation`](../../engine/interfaces/CacheInstrumentation.md).[`request`](../../engine/interfaces/CacheInstrumentation.md#request)

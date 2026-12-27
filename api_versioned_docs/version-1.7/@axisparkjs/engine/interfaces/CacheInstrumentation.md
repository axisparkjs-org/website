# Interface: CacheInstrumentation

A hook that observes the requests of the handlers cached with `@Cache()` in every transport. Register it with
`CacheProcessor.registerInstrumentation()`. The `TelemetryPlugin` of `@axisparkjs/telemetry` implements it with OpenTelemetry.

## Methods

### request()

> **request**(`context`, `outcome`): `void`

Called once for each request of a cached handler whose key is resolved. It must not throw, and it is not awaited.
- `hit`: the result was read from the store, or shared by a request of the same key that was already invoking the handler, so the
  handler was not invoked.
- `miss`: the handler was invoked, because the result was not cached or the store failed.

#### Parameters

##### context

[`ExecutionContext`](ExecutionContext.md)

The execution context of the request, with the transport and the handler.

##### outcome

[`CacheOutcome`](../type-aliases/CacheOutcome.md)

Whether the result came from the cache.

#### Returns

`void`

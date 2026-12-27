# Class: GrpcRateLimitGuard

Applies the rate limits of the gRPC methods and raises a `GrpcResourceExhaustedError` when a client exceeds them, so the handler is not
invoked. The client receives a `RESOURCE_EXHAUSTED` status with the trailer `retry-after-ms`.

## Constructors

### Constructor

> **new GrpcRateLimitGuard**(`rateLimitGenerator`, `rateLimitProcessor`, `options`): `GrpcRateLimitGuard`

#### Parameters

##### rateLimitGenerator

[`RateLimitGenerator`](../../engine/classes/RateLimitGenerator.md)

##### rateLimitProcessor

[`RateLimitProcessor`](../../engine/classes/RateLimitProcessor.md)

##### options

[`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md)

#### Returns

`GrpcRateLimitGuard`

## Methods

### failedCheckRateLimit()

> **failedCheckRateLimit**(`context`): `Promise`\<`void`\>

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

#### Returns

`Promise`\<`void`\>

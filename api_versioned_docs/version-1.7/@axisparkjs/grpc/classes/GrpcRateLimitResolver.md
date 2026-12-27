# Class: GrpcRateLimitResolver

Identifies the gRPC clients with the `rateLimitOptions.by` option of the plugin. `RateLimitProcessor` counts the calls per client and
method:

- `'address'` (default): the IP address of the peer, falling back to the peer when it has no IP address.
- `'peer'`: the peer, with its port, which changes with every connection.
- `'metadata:<key>'`: the first value of a metadata key, such as an API key.
- A function, for example to count the calls per authenticated user.

## Implements

- [`RateLimitResolver`](../../engine/interfaces/RateLimitResolver.md)

## Constructors

### Constructor

> **new GrpcRateLimitResolver**(`options`): `GrpcRateLimitResolver`

#### Parameters

##### options

[`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md)

#### Returns

`GrpcRateLimitResolver`

## Methods

### resolve()

> **resolve**(`context`): `Promise`\<`string` \| `undefined`\>

#### Parameters

##### context

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

#### Returns

`Promise`\<`string` \| `undefined`\>

#### Implementation of

[`RateLimitResolver`](../../engine/interfaces/RateLimitResolver.md).[`resolve`](../../engine/interfaces/RateLimitResolver.md#resolve)

# Class: GrpcCacheResolver

Builds the cache key of the gRPC calls. Only unary methods are cached: the streaming methods are never cached. The key is the request
message as JSON, with the keys of its objects sorted recursively and the binary fields encoded in base64, so two equal requests share
the key whatever the order of their fields. A custom `key` in `@Cache()` replaces it.

## Implements

- [`CacheResolver`](../../engine/interfaces/CacheResolver.md)

## Constructors

### Constructor

> **new GrpcCacheResolver**(): `GrpcCacheResolver`

#### Returns

`GrpcCacheResolver`

## Methods

### resolve()

> **resolve**(`context`, `definition`): `string` \| `undefined`

Resolves the key of the request.

#### Parameters

##### context

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

The execution context of the request.

##### definition

[`CacheDefinition`](../../engine/classes/CacheDefinition.md)

The cache of the handler. When it has a custom `key`, the resolver uses it instead of its own key.

#### Returns

`string` \| `undefined`

The key, or `undefined` when the request cannot be cached.

#### Implementation of

[`CacheResolver`](../../engine/interfaces/CacheResolver.md).[`resolve`](../../engine/interfaces/CacheResolver.md#resolve)

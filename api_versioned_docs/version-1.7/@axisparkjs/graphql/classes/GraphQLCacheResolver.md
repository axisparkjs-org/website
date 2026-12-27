# Class: GraphQLCacheResolver

Builds the cache key of the GraphQL fields. Only queries are cached, by their arguments as JSON with the keys of their objects sorted
recursively. A custom `key` in `@Cache()` replaces it, and enables the cache of mutations and `@ResolveField()` methods explicitly.
Subscriptions are never cached.

## Implements

- [`CacheResolver`](../../engine/interfaces/CacheResolver.md)

## Constructors

### Constructor

> **new GraphQLCacheResolver**(): `GraphQLCacheResolver`

#### Returns

`GraphQLCacheResolver`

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

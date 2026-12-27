# Class: GraphQLRateLimitResolver

Identifies the GraphQL clients with the `rateLimitOptions.by` option of the plugin: by `'address'` (default), the remote address of
the request, or with a function, for example to count the executions per authenticated user.

## Implements

- [`RateLimitResolver`](../../engine/interfaces/RateLimitResolver.md)

## Constructors

### Constructor

> **new GraphQLRateLimitResolver**(`options`): `GraphQLRateLimitResolver`

#### Parameters

##### options

[`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md)

#### Returns

`GraphQLRateLimitResolver`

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

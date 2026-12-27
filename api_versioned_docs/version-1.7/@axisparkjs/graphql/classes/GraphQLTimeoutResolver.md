# Class: GraphQLTimeoutResolver

A resolver for handling the timeouts of the GraphQL fields. It throws a `GraphQLTimeoutError` (`TIMEOUT`) with the configured message.
The timeout applies to each field execution; for subscriptions, it covers the execution until the handler returns the iterable, not the
life of the subscription.

## Implements

- [`TimeoutResolver`](../../engine/interfaces/TimeoutResolver.md)

## Constructors

### Constructor

> **new GraphQLTimeoutResolver**(`options?`): `GraphQLTimeoutResolver`

#### Parameters

##### options?

[`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md)

#### Returns

`GraphQLTimeoutResolver`

## Methods

### resolve()

> **resolve**(`timeout`): `Promise`\<`void`\>

Resolves a timeout definition based on the execution transport.

#### Parameters

##### timeout

[`TimeoutDefinition`](../../engine/classes/TimeoutDefinition.md)

The timeout definition to resolve.

#### Returns

`Promise`\<`void`\>

A promise resolving when the timeout has been resolved or void if synchronous.

#### Implementation of

[`TimeoutResolver`](../../engine/interfaces/TimeoutResolver.md).[`resolve`](../../engine/interfaces/TimeoutResolver.md#resolve)

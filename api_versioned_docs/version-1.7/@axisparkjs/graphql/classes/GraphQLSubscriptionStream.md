# Class: GraphQLSubscriptionStream\<T\>

The stream of the events of a subscription, returned to `graphql-js`. It tells when the subscription ends: the source ends or fails, or
the client completes the subscription or disconnects, in which case `graphql-ws` calls `return()` and the signal of the operation is
aborted, so the `@Signal()` of the handler is aborted too.

## Type Parameters

### T

`T` = `unknown`

## Implements

- `AsyncIterable`\<`T`\>

## Constructors

### Constructor

> **new GraphQLSubscriptionStream**\<`T`\>(`source`, `cancel?`): `GraphQLSubscriptionStream`\<`T`\>

#### Parameters

##### source

`AsyncIterable`\<`T`\>

The events returned by the handler.

##### cancel?

(`reason?`) => `void`

Aborts the signal of the operation.

#### Returns

`GraphQLSubscriptionStream`\<`T`\>

## Properties

### finished

> `readonly` **finished**: `Promise`\<`void`\>

Resolved when the subscription ends.

## Methods

### \[asyncIterator\]()

> **\[asyncIterator\]**(): `AsyncIterator`\<`T`\>

#### Returns

`AsyncIterator`\<`T`\>

#### Implementation of

`AsyncIterable.[asyncIterator]`

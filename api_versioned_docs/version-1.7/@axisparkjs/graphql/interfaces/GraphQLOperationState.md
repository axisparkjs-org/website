# Interface: GraphQLOperationState

The state of a GraphQL operation, shared by every field executed by the operation. It is the context value of `graphql-js`.

## Properties

### cancel?

> `optional` **cancel?**: (`reason?`) => `void`

Aborts the signal of the operation. Only set for the operations of the WebSocket server.

#### Parameters

##### reason?

`unknown`

#### Returns

`void`

***

### request

> **request**: [`GraphQLOperationRequest`](GraphQLOperationRequest.md)

The request that carries the operation.

***

### scopedContainer

> **scopedContainer**: [`ScopedContainer`](../../di/classes/ScopedContainer.md)

The scoped container of the operation, shared by its fields, so scoped providers such as DataLoaders batch their calls.

***

### signal

> **signal**: `AbortSignal`

Aborted when the client disconnects, or when a subscription completes.

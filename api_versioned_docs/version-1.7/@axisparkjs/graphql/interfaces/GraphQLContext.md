# Interface: GraphQLContext

Represents the context of the execution of a GraphQL field. Extends the ExecutionContext from the engine module.

The fields of one operation share its `scopedContainer` and its `signal`, which is aborted when the HTTP client disconnects, or when a
subscription completes or its socket is closed.

## Extends

- [`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

## Properties

### args

> **args**: `Record`\<`string`, `unknown`\>

The arguments of the field.

***

### cancel?

> `optional` **cancel?**: (`reason?`) => `void`

Aborts the signal of the operation. Only set for the operations of the WebSocket server, to end the subscriptions.

#### Parameters

##### reason?

`unknown`

#### Returns

`void`

***

### definition

> **definition**: [`GraphQLFieldDefinition`](../classes/GraphQLFieldDefinition.md)

The definition of the field resolved by the handler.

***

### error?

> `optional` **error?**: `Error`

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`error`](../../engine/interfaces/ExecutionContext.md#error)

***

### info

> **info**: `GraphQLResolveInfo`

The information of the field given by `graphql-js`.

***

### onResponse?

> `optional` **onResponse?**: () => `void`

Called by the results when the response is set. The subscriptions use it to return the stream before it ends.

#### Returns

`void`

***

### operation

> **operation**: [`GraphQLOperation`](GraphQLOperation.md)

The operation that executes the field.

***

### parent

> **parent**: `unknown`

The parent value of the field: `undefined` for the root fields.

***

### propertyKey

> **propertyKey**: `string` \| `symbol`

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`propertyKey`](../../engine/interfaces/ExecutionContext.md#propertykey)

***

### request

> **request**: [`GraphQLOperationRequest`](GraphQLOperationRequest.md)

The request that carries the operation.

***

### response?

> `optional` **response?**: [`GraphQLResponse`](../type-aliases/GraphQLResponse.md)

The outcome of the field, set when its result is processed.

***

### scopedContainer

> **scopedContainer**: [`ScopedContainer`](../../di/classes/ScopedContainer.md)

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`scopedContainer`](../../engine/interfaces/ExecutionContext.md#scopedcontainer)

***

### signal

> **signal**: `AbortSignal`

Aborted when the execution times out (with an `ExecutionTimeoutError` as reason) or its client stops waiting (with the reason given by the transport, such as a `ClientDisconnectedError`). Pass it to `fetch`, database drivers or your own loops to stop the work of a handler that nobody will read. Handlers receive it with `@Signal()`.

The transport can give its own signal in this property when it creates the context: the `ExecutionEngine` replaces it with a signal of the execution that is also aborted when the signal of the transport is aborted.

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`signal`](../../engine/interfaces/ExecutionContext.md#signal)

***

### target

> **target**: [`ClassType`](../../common/type-aliases/ClassType.md)

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`target`](../../engine/interfaces/ExecutionContext.md#target)

***

### transport

> **transport**: [`ExecutionTransport`](../../engine/enumerations/ExecutionTransport.md)

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`transport`](../../engine/interfaces/ExecutionContext.md#transport)

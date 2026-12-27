# Interface: GrpcContext

Represents the context of a gRPC call. Extends the ExecutionContext from the engine module.

Its `signal` is aborted with a `ClientDisconnectedError` when the client cancels the call or its deadline is exceeded.

## Extends

- [`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

## Properties

### call

> **call**: [`GrpcCall`](../type-aliases/GrpcCall.md)

The call of `@grpc/grpc-js`: unary, readable, writable or duplex, according to the kind of the method.

***

### callback?

> `optional` **callback?**: [`GrpcCallback`](../type-aliases/GrpcCallback.md)

The callback that answers unary and client streaming calls. Undefined for server and bidirectional streaming.

***

### definition

> **definition**: [`GrpcMethodDefinition`](../classes/GrpcMethodDefinition.md)

The definition of the method that handles the call.

***

### error?

> `optional` **error?**: `Error`

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`error`](../../engine/interfaces/ExecutionContext.md#error)

***

### metadata

> **metadata**: `Metadata`

The metadata of the request.

***

### peer

> **peer**: `string`

The peer of the call, such as `ipv4:127.0.0.1:52344`.

***

### propertyKey

> **propertyKey**: `string` \| `symbol`

#### Inherited from

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md).[`propertyKey`](../../engine/interfaces/ExecutionContext.md#propertykey)

***

### remoteAddress

> **remoteAddress**: `string` \| `undefined`

The IP address of the client, parsed from the peer, or undefined when the peer has no IP address (such as a Unix socket).

***

### request?

> `optional` **request?**: `unknown`

The request message. Only set for unary and server streaming methods.

***

### response?

> `optional` **response?**: [`GrpcResponse`](GrpcResponse.md)

The outcome of the call, set when its result is processed.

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

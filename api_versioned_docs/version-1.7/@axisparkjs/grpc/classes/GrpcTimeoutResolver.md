# Class: GrpcTimeoutResolver

A resolver for handling the timeouts of the gRPC calls. It throws a `GrpcDeadlineExceededError` with the configured message, which is
sent to the client as a `DEADLINE_EXCEEDED` status. For streaming responses, the timeout covers the execution until the handler returns
the iterable, not the consumption of the stream.

## Implements

- [`TimeoutResolver`](../../engine/interfaces/TimeoutResolver.md)

## Constructors

### Constructor

> **new GrpcTimeoutResolver**(`options?`): `GrpcTimeoutResolver`

#### Parameters

##### options?

[`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md)

#### Returns

`GrpcTimeoutResolver`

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

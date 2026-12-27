# Class: GrpcCallSignal

The signal of a gRPC call: it is aborted with a `ClientDisconnectedError` when the call is cancelled, because the client cancelled it,
closed the connection, or its deadline was exceeded.

## Constructors

### Constructor

> **new GrpcCallSignal**(`call`): `GrpcCallSignal`

#### Parameters

##### call

[`GrpcCall`](../type-aliases/GrpcCall.md)

The call of `@grpc/grpc-js`.

#### Returns

`GrpcCallSignal`

## Accessors

### signal

#### Get Signature

> **get** **signal**(): `AbortSignal`

The signal of the call.

##### Returns

`AbortSignal`

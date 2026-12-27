# Class: GrpcErrorSenderStatic

A static class that answers a gRPC call with the status of an error: through the callback of unary and client streaming calls, or by
emitting the error on the stream of server and bidirectional streaming calls. Its metadata is sent as trailers.

## Constructors

### Constructor

> **new GrpcErrorSenderStatic**(): `GrpcErrorSenderStatic`

#### Returns

`GrpcErrorSenderStatic`

## Methods

### send()

> **send**(`context`, `error`): `void`

Answers the call of the context with the error, and stores the response in the context. Cancelled calls are not answered.

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The context of the call.

##### error

[`GrpcError`](GrpcError.md)

The error to send.

#### Returns

`void`

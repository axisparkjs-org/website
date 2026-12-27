# Type Alias: GrpcHandler

> **GrpcHandler** = (`call`, `callback?`) => `Promise`\<`void`\>

A function that runs a gRPC call through the execution engine and answers it.

## Parameters

### call

[`GrpcCall`](GrpcCall.md)

The call of `@grpc/grpc-js`.

### callback?

[`GrpcCallback`](GrpcCallback.md)

The callback of unary and client streaming calls.

## Returns

`Promise`\<`void`\>

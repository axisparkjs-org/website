# Class: GrpcReturnErrorFilter

A global filter for returning the errors of the gRPC handlers to the clients as gRPC statuses, mapped by the `GrpcErrorMapper`. The
errors mapped to `INTERNAL` are logged, because their details are hidden from the clients.

## Constructors

### Constructor

> **new GrpcReturnErrorFilter**(`logger`): `GrpcReturnErrorFilter`

#### Parameters

##### logger

`Logger`

#### Returns

`GrpcReturnErrorFilter`

## Methods

### error()

> **error**(`error`, `context`): `Promise`\<[`ErrorGrpcResult`](ErrorGrpcResult.md)\>

Handles errors by returning them as gRPC error results.

#### Parameters

##### error

`Error`

The error to handle.

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The gRPC context of the call.

#### Returns

`Promise`\<[`ErrorGrpcResult`](ErrorGrpcResult.md)\>

An ErrorGrpcResult.

# Class: GrpcResultsStatic

A static class for creating gRPC results.

## Constructors

### Constructor

> **new GrpcResultsStatic**(): `GrpcResultsStatic`

#### Returns

`GrpcResultsStatic`

## Methods

### Error()

> **Error**(`error`): [`ErrorGrpcResult`](ErrorGrpcResult.md)

Creates an error result.

#### Parameters

##### error

[`GrpcError`](GrpcError.md)

The error, whose code is the status of the call.

#### Returns

[`ErrorGrpcResult`](ErrorGrpcResult.md)

***

### Ok()

> **Ok**(`value`, `options?`): [`OkGrpcResult`](OkGrpcResult.md)\<`unknown`\>

Creates a successful result.

#### Parameters

##### value

`unknown`

The response message, or an `AsyncIterable` of messages for streaming responses.

##### options?

[`GrpcResultOptions`](../interfaces/GrpcResultOptions.md)

The metadata of the response, sent before the first message, and the trailers, sent at the end.

#### Returns

[`OkGrpcResult`](OkGrpcResult.md)\<`unknown`\>

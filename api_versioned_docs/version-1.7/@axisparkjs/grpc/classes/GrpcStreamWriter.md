# Class: GrpcStreamWriter

Writes the response of a server or bidirectional streaming call.

The items of an `AsyncIterable` are written one by one, waiting for the `drain` event when the call buffers too much, and the call is
ended with the trailers when the iterable ends. When the client cancels the call, the writer stops and calls `return()` on the iterator.
When the iterable throws, the error is sent as a gRPC status, mapped like the errors of the handlers, and `return()` is called.

## Constructors

### Constructor

> **new GrpcStreamWriter**(`context`, `options`): `GrpcStreamWriter`

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The context of the call.

##### options

[`GrpcResultOptions`](../interfaces/GrpcResultOptions.md)

The metadata and the trailers of the response.

#### Returns

`GrpcStreamWriter`

## Methods

### write()

> **write**(`value`): `Promise`\<`void`\>

Writes the value to the call and ends it.

#### Parameters

##### value

`unknown`

An `AsyncIterable` with the messages, or a single message.

#### Returns

`Promise`\<`void`\>

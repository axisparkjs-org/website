# Class: ErrorGrpcResult

A result for errors: it answers the call with the status code and the message of the error, and its metadata as trailers.

## Extends

- [`GrpcResult`](GrpcResult.md)\<[`GrpcError`](GrpcError.md)\>

## Constructors

### Constructor

> **new ErrorGrpcResult**(`error`): `ErrorGrpcResult`

#### Parameters

##### error

[`GrpcError`](GrpcError.md)

#### Returns

`ErrorGrpcResult`

#### Overrides

[`GrpcResult`](GrpcResult.md).[`constructor`](GrpcResult.md#constructor)

## Properties

### rc

> `readonly` **rc**: `number`

#### Inherited from

[`GrpcResult`](GrpcResult.md).[`rc`](GrpcResult.md#rc)

***

### value

> `readonly` **value**: [`GrpcError`](GrpcError.md)

#### Inherited from

[`GrpcResult`](GrpcResult.md).[`value`](GrpcResult.md#value)

## Methods

### process()

> **process**(`context`): `Promise`\<`void`\>

Processes the result using the provided execution context.

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The execution context containing relevant information for processing.

#### Returns

`Promise`\<`void`\>

A promise resolving when the result has been processed.

#### Overrides

[`GrpcResult`](GrpcResult.md).[`process`](GrpcResult.md#process)

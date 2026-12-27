# Class: OkGrpcResult\<T\>

A successful result. Unary and client streaming methods answer with the value as the response message (`undefined` and `null` are sent
as an empty message). Server and bidirectional streaming methods write every item of an `AsyncIterable` (such as an async generator), or
the value once when it is not iterable, and end the call.

## Extends

- [`GrpcResult`](GrpcResult.md)\<`T`\>

## Type Parameters

### T

`T` = `unknown`

## Constructors

### Constructor

> **new OkGrpcResult**\<`T`\>(`value`, `options?`): `OkGrpcResult`\<`T`\>

#### Parameters

##### value

`T`

##### options?

[`GrpcResultOptions`](../interfaces/GrpcResultOptions.md) = `{}`

#### Returns

`OkGrpcResult`\<`T`\>

#### Overrides

[`GrpcResult`](GrpcResult.md).[`constructor`](GrpcResult.md#constructor)

## Properties

### options

> `readonly` **options**: [`GrpcResultOptions`](../interfaces/GrpcResultOptions.md) = `{}`

***

### rc

> `readonly` **rc**: `number`

#### Inherited from

[`GrpcResult`](GrpcResult.md).[`rc`](GrpcResult.md#rc)

***

### value

> `readonly` **value**: `T`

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

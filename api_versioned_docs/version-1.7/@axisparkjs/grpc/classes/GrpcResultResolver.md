# Class: GrpcResultResolver

A resolver for creating gRPC results from the values returned by the handlers.

## Implements

- [`ResultResolver`](../../engine/classes/ResultResolver.md)

## Constructors

### Constructor

> **new GrpcResultResolver**(): `GrpcResultResolver`

#### Returns

`GrpcResultResolver`

## Methods

### resolve()

> **resolve**(`result`): [`ResultDefinition`](../../engine/classes/ResultDefinition.md)

Resolves a value into a successful gRPC result.

#### Parameters

##### result

`unknown`

The value returned by the handler.

#### Returns

[`ResultDefinition`](../../engine/classes/ResultDefinition.md)

The gRPC result.

#### Implementation of

[`ResultResolver`](../../engine/classes/ResultResolver.md).[`resolve`](../../engine/classes/ResultResolver.md#resolve)

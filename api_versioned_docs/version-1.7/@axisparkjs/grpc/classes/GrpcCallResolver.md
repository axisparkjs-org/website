# Class: GrpcCallResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<[`GrpcCall`](../type-aliases/GrpcCall.md)\>

## Constructors

### Constructor

> **new GrpcCallResolver**(): `GrpcCallResolver`

#### Returns

`GrpcCallResolver`

## Methods

### resolve()

> **resolve**(`context`): [`GrpcCall`](../type-aliases/GrpcCall.md)

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The execution context containing relevant information for parameter resolution.

#### Returns

[`GrpcCall`](../type-aliases/GrpcCall.md)

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

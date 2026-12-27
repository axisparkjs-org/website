# Class: GrpcContextResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<[`GrpcContext`](../interfaces/GrpcContext.md)\>

## Constructors

### Constructor

> **new GrpcContextResolver**(): `GrpcContextResolver`

#### Returns

`GrpcContextResolver`

## Methods

### resolve()

> **resolve**(`context`): [`GrpcContext`](../interfaces/GrpcContext.md)

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The execution context containing relevant information for parameter resolution.

#### Returns

[`GrpcContext`](../interfaces/GrpcContext.md)

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

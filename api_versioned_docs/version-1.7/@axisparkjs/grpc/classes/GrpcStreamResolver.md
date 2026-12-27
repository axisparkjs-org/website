# Class: GrpcStreamResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<`AsyncIterable`\<`unknown`\>\>

## Constructors

### Constructor

> **new GrpcStreamResolver**(): `GrpcStreamResolver`

#### Returns

`GrpcStreamResolver`

## Methods

### resolve()

> **resolve**(`context`): `AsyncIterator`\<`any`, `undefined`, `any`\>

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The execution context containing relevant information for parameter resolution.

#### Returns

`AsyncIterator`\<`any`, `undefined`, `any`\>

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

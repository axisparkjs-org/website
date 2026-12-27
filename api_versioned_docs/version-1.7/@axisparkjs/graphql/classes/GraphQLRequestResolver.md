# Class: GraphQLRequestResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<[`GraphQLOperationRequest`](../interfaces/GraphQLOperationRequest.md)\>

## Constructors

### Constructor

> **new GraphQLRequestResolver**(): `GraphQLRequestResolver`

#### Returns

`GraphQLRequestResolver`

## Methods

### resolve()

> **resolve**(`context`): [`GraphQLOperationRequest`](../interfaces/GraphQLOperationRequest.md)

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The execution context containing relevant information for parameter resolution.

#### Returns

[`GraphQLOperationRequest`](../interfaces/GraphQLOperationRequest.md)

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

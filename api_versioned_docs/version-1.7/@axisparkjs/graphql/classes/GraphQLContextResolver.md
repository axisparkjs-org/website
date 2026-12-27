# Class: GraphQLContextResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<[`GraphQLContext`](../interfaces/GraphQLContext.md)\>

## Constructors

### Constructor

> **new GraphQLContextResolver**(): `GraphQLContextResolver`

#### Returns

`GraphQLContextResolver`

## Methods

### resolve()

> **resolve**(`context`): [`GraphQLContext`](../interfaces/GraphQLContext.md)

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The execution context containing relevant information for parameter resolution.

#### Returns

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

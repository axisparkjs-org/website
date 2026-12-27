# Class: GraphQLInfoResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<`GraphQLResolveInfo`\>

## Constructors

### Constructor

> **new GraphQLInfoResolver**(): `GraphQLInfoResolver`

#### Returns

`GraphQLInfoResolver`

## Methods

### resolve()

> **resolve**(`context`): `GraphQLResolveInfo`

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The execution context containing relevant information for parameter resolution.

#### Returns

`GraphQLResolveInfo`

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

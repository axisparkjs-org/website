# Class: GraphQLArgsResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<`unknown`\>

## Constructors

### Constructor

> **new GraphQLArgsResolver**(): `GraphQLArgsResolver`

#### Returns

`GraphQLArgsResolver`

## Methods

### resolve()

> **resolve**(`context`, `parameter`): `unknown`

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The execution context containing relevant information for parameter resolution.

##### parameter

[`ParameterDefinition`](../../engine/classes/ParameterDefinition.md)

The parameter definition that provides metadata and context for resolution.

#### Returns

`unknown`

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

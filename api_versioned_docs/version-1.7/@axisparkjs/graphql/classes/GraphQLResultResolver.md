# Class: GraphQLResultResolver

A resolver for creating GraphQL results from the values returned by the handlers.

## Implements

- [`ResultResolver`](../../engine/classes/ResultResolver.md)

## Constructors

### Constructor

> **new GraphQLResultResolver**(): `GraphQLResultResolver`

#### Returns

`GraphQLResultResolver`

## Methods

### resolve()

> **resolve**(`result`): [`ResultDefinition`](../../engine/classes/ResultDefinition.md)

Resolves a value into a successful GraphQL result.

#### Parameters

##### result

`unknown`

The value returned by the handler.

#### Returns

[`ResultDefinition`](../../engine/classes/ResultDefinition.md)

The GraphQL result.

#### Implementation of

[`ResultResolver`](../../engine/classes/ResultResolver.md).[`resolve`](../../engine/classes/ResultResolver.md#resolve)

# Abstract Class: GraphQLResult\<T\>

An abstract class for representing GraphQL results. Processing a result stores the response of the field in the context.

## Extends

- [`ResultDefinition`](../../engine/classes/ResultDefinition.md)\<`T`\>

## Extended by

- [`OkGraphQLResult`](OkGraphQLResult.md)
- [`ErrorGraphQLResult`](ErrorGraphQLResult.md)

## Type Parameters

### T

`T` = `unknown`

## Constructors

### Constructor

> **new GraphQLResult**\<`T`\>(`value`, `rc`): `GraphQLResult`\<`T`\>

#### Parameters

##### value

`T`

##### rc

`number`

#### Returns

`GraphQLResult`\<`T`\>

#### Overrides

[`ResultDefinition`](../../engine/classes/ResultDefinition.md).[`constructor`](../../engine/classes/ResultDefinition.md#constructor)

## Properties

### rc

> `readonly` **rc**: `number`

#### Inherited from

[`ResultDefinition`](../../engine/classes/ResultDefinition.md).[`rc`](../../engine/classes/ResultDefinition.md#rc)

***

### value

> `readonly` **value**: `T`

#### Inherited from

[`ResultDefinition`](../../engine/classes/ResultDefinition.md).[`value`](../../engine/classes/ResultDefinition.md#value)

## Methods

### process()

> `abstract` **process**(`context`): `Promise`\<`void`\>

Processes the result using the provided execution context.

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The execution context containing relevant information for processing.

#### Returns

`Promise`\<`void`\>

A promise resolving when the result has been processed.

#### Overrides

[`ResultDefinition`](../../engine/classes/ResultDefinition.md).[`process`](../../engine/classes/ResultDefinition.md#process)

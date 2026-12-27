# Class: OkGraphQLResult\<T\>

A successful result: the value of the field, where `undefined` is `null`. The handler of a subscription returns an `AsyncIterable` with
its events: the result is processed until the subscription ends, so the `@Signal()` of the handler stays linked to the operation.

## Extends

- [`GraphQLResult`](GraphQLResult.md)\<`T`\>

## Type Parameters

### T

`T` = `unknown`

## Constructors

### Constructor

> **new OkGraphQLResult**\<`T`\>(`value`): `OkGraphQLResult`\<`T`\>

#### Parameters

##### value

`T`

#### Returns

`OkGraphQLResult`\<`T`\>

#### Overrides

[`GraphQLResult`](GraphQLResult.md).[`constructor`](GraphQLResult.md#constructor)

## Properties

### rc

> `readonly` **rc**: `number`

#### Inherited from

[`GraphQLResult`](GraphQLResult.md).[`rc`](GraphQLResult.md#rc)

***

### value

> `readonly` **value**: `T`

#### Inherited from

[`GraphQLResult`](GraphQLResult.md).[`value`](GraphQLResult.md#value)

## Methods

### process()

> **process**(`context`): `Promise`\<`void`\>

Processes the result using the provided execution context.

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The execution context containing relevant information for processing.

#### Returns

`Promise`\<`void`\>

A promise resolving when the result has been processed.

#### Overrides

[`GraphQLResult`](GraphQLResult.md).[`process`](GraphQLResult.md#process)

# Class: ErrorGraphQLResult

A result for errors: the field resolves to an entry of the `errors` of the response, with its `path` and `extensions.code`.

## Extends

- [`GraphQLResult`](GraphQLResult.md)\<[`GraphQLRequestError`](GraphQLRequestError.md)\>

## Constructors

### Constructor

> **new ErrorGraphQLResult**(`error`): `ErrorGraphQLResult`

#### Parameters

##### error

[`GraphQLRequestError`](GraphQLRequestError.md)

#### Returns

`ErrorGraphQLResult`

#### Overrides

[`GraphQLResult`](GraphQLResult.md).[`constructor`](GraphQLResult.md#constructor)

## Properties

### rc

> `readonly` **rc**: `number`

#### Inherited from

[`GraphQLResult`](GraphQLResult.md).[`rc`](GraphQLResult.md#rc)

***

### value

> `readonly` **value**: [`GraphQLRequestError`](GraphQLRequestError.md)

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

# Class: GraphQLReturnErrorFilter

A global filter for returning the errors of the GraphQL handlers as entries of the `errors` of the response, mapped by the
`GraphQLErrorMapper`. The errors mapped to `INTERNAL_SERVER_ERROR` are logged, because their details are hidden from the clients.

## Constructors

### Constructor

> **new GraphQLReturnErrorFilter**(`logger`): `GraphQLReturnErrorFilter`

#### Parameters

##### logger

`Logger`

#### Returns

`GraphQLReturnErrorFilter`

## Methods

### error()

> **error**(`error`, `context`): `Promise`\<[`ErrorGraphQLResult`](ErrorGraphQLResult.md)\>

Handles errors by returning them as GraphQL error results.

#### Parameters

##### error

`Error`

The error to handle.

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The GraphQL context of the field.

#### Returns

`Promise`\<[`ErrorGraphQLResult`](ErrorGraphQLResult.md)\>

An ErrorGraphQLResult.

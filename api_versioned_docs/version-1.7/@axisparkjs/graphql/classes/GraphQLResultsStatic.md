# Class: GraphQLResultsStatic

A static class for creating GraphQL results.

## Constructors

### Constructor

> **new GraphQLResultsStatic**(): `GraphQLResultsStatic`

#### Returns

`GraphQLResultsStatic`

## Methods

### Error()

> **Error**(`error`): [`ErrorGraphQLResult`](ErrorGraphQLResult.md)

Creates an error result.

#### Parameters

##### error

[`GraphQLRequestError`](GraphQLRequestError.md)

The error added to the `errors` of the response.

#### Returns

[`ErrorGraphQLResult`](ErrorGraphQLResult.md)

***

### Ok()

> **Ok**(`value`): [`OkGraphQLResult`](OkGraphQLResult.md)\<`unknown`\>

Creates a successful result.

#### Parameters

##### value

`unknown`

The value of the field, or an `AsyncIterable` with the events of a subscription.

#### Returns

[`OkGraphQLResult`](OkGraphQLResult.md)\<`unknown`\>

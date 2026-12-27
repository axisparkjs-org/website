# Class: GraphQLErrorMapperStatic

A static class that converts any error into a [GraphQLRequestError](GraphQLRequestError.md), and into the `GraphQLError` added to the response:

- `GraphQLRequestError`: as it is.
- `PipeStepError`, such as the validation errors of `ValidateSchema()`: `BAD_USER_INPUT`.
- `AuthenticationError` and `AuthorizationError` of `@axisparkjs/security`: `UNAUTHENTICATED` and `FORBIDDEN`.
- `ExecutionTimeoutError`: `TIMEOUT`.
- An error with a numeric HTTP `status` (400, 401, 403, 404 or 429): its GraphQL equivalent.
- Any other error: `INTERNAL_SERVER_ERROR`, with the message `Internal server error` while `maskErrors` is enabled.

## Constructors

### Constructor

> **new GraphQLErrorMapperStatic**(): `GraphQLErrorMapperStatic`

#### Returns

`GraphQLErrorMapperStatic`

## Methods

### configure()

> **configure**(`options`): `void`

Configures the mapper. The `GraphQLPlugin` calls it when it is registered.

#### Parameters

##### options

Whether the message of the unknown errors is hidden from the clients. Defaults to true.

###### maskErrors?

`boolean`

#### Returns

`void`

***

### map()

> **map**(`error`): [`GraphQLRequestError`](GraphQLRequestError.md)

Converts an error into a GraphQL request error.

#### Parameters

##### error

`unknown`

The error to convert.

#### Returns

[`GraphQLRequestError`](GraphQLRequestError.md)

The GraphQL request error, which is the error itself when it already is one.

***

### toGraphQLError()

> **toGraphQLError**(`error`): `GraphQLError`

Creates the `GraphQLError` of a request error, with its code and extensions.

#### Parameters

##### error

[`GraphQLRequestError`](GraphQLRequestError.md)

The request error.

#### Returns

`GraphQLError`

The error added to the response by `graphql-js`.

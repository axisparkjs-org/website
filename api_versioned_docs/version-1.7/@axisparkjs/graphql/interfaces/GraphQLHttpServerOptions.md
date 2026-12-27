# Interface: GraphQLHttpServerOptions

Options of the GraphQL HTTP server.

## Properties

### address

> **address**: [`GraphQLClientAddress`](../classes/GraphQLClientAddress.md)

Resolves the addresses of the clients.

***

### graphiql?

> `optional` **graphiql?**: [`GraphiQLPage`](../classes/GraphiQLPage.md)

The GraphiQL page, served to the `GET` requests that accept HTML.

***

### operations

> **operations**: [`GraphQLOperationFactory`](../classes/GraphQLOperationFactory.md)

Creates the state of the operations.

***

### path

> **path**: `string`

The path of the endpoint, with the base path of the HTTP plugin when it is mounted on its server.

***

### rules

> **rules**: [`GraphQLValidationRules`](../classes/GraphQLValidationRules.md)

The validation rules of the documents.

***

### schema

> **schema**: `GraphQLSchema`

The executable schema.

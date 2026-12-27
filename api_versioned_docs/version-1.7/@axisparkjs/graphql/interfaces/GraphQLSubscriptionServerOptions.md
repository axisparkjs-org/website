# Interface: GraphQLSubscriptionServerOptions

Options of the GraphQL subscription server.

## Properties

### address

> **address**: [`GraphQLClientAddress`](../classes/GraphQLClientAddress.md)

Resolves the addresses of the clients.

***

### connectionInitWaitTimeout?

> `optional` **connectionInitWaitTimeout?**: `number`

The milliseconds a client has to send its `connection_init` message.

***

### operations

> **operations**: [`GraphQLOperationFactory`](../classes/GraphQLOperationFactory.md)

Creates the state of the operations.

***

### path

> **path**: `string`

The path of the WebSocket endpoint.

***

### rules

> **rules**: [`GraphQLValidationRules`](../classes/GraphQLValidationRules.md)

The validation rules of the documents.

***

### schema

> **schema**: `GraphQLSchema`

The executable schema.

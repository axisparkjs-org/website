# Interface: GraphQLSubscriptionOptions

Options of the subscriptions over WebSocket, served with the `graphql-transport-ws` protocol of `graphql-ws`.

## Properties

### connectionInitWaitTimeout?

> `optional` **connectionInitWaitTimeout?**: `number`

The milliseconds a client has to send its `connection_init` message. Defaults to 3000, the default of `graphql-ws`.

***

### path?

> `optional` **path?**: `string`

The path of the WebSocket endpoint. Defaults to the path of the HTTP endpoint.

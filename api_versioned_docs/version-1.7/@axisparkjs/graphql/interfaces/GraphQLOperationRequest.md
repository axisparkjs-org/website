# Interface: GraphQLOperationRequest

The request that carries a GraphQL operation: an HTTP request for queries and mutations, or the WebSocket handshake for subscriptions.

## Properties

### connectionParams?

> `optional` **connectionParams?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

The connection parameters sent by a WebSocket client in its `connection_init` message. Only set for subscriptions.

***

### headers

> **headers**: `Readonly`\<`Record`\<`string`, `string` \| `string`[] \| `undefined`\>\>

The headers of the HTTP request or of the WebSocket handshake, with their names in lower case.

***

### remoteAddress

> **remoteAddress**: `string` \| `undefined`

The address of the client, resolved with the `trustProxy` option.

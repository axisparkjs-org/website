# Class: GraphQLSubscriptionServer

Serves the operations over WebSocket with the `graphql-transport-ws` protocol of `graphql-ws`, mainly the subscriptions. It is attached
to the upgrades of a path of an HTTP server, so it coexists with the `WebSocketPlugin` on the same server. The signal of each operation is
aborted when the subscription completes or the socket is closed.

## Constructors

### Constructor

> **new GraphQLSubscriptionServer**(`options`): `GraphQLSubscriptionServer`

#### Parameters

##### options

[`GraphQLSubscriptionServerOptions`](../interfaces/GraphQLSubscriptionServerOptions.md)

#### Returns

`GraphQLSubscriptionServer`

## Properties

### path

> `readonly` **path**: `string`

## Methods

### attach()

> **attach**(`server`): `void`

Attaches the server to the upgrades of the path on an HTTP server.

#### Parameters

##### server

[`HttpServer`](../../common/type-aliases/HttpServer.md)

The HTTP server.

#### Returns

`void`

***

### close()

> **close**(): `Promise`\<`void`\>

Closes the connections with `1001 Going away` and detaches the server.

#### Returns

`Promise`\<`void`\>

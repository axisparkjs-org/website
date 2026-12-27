# Class: GraphQLHttpServer

Serves the queries and the mutations over HTTP with `graphql-http`, on `GET` and `POST`. It opens its own server, where other paths are
answered with `404`, or it is mounted on a path of an existing server, such as the server of the HTTP plugin.

## Constructors

### Constructor

> **new GraphQLHttpServer**(`options`): `GraphQLHttpServer`

#### Parameters

##### options

[`GraphQLHttpServerOptions`](../interfaces/GraphQLHttpServerOptions.md)

#### Returns

`GraphQLHttpServer`

## Properties

### path

> `readonly` **path**: `string`

## Accessors

### server

#### Get Signature

> **get** **server**(): [`HttpServer`](../../common/type-aliases/HttpServer.md) \| `undefined`

The server where the endpoint is served: its own server, or the server it is mounted on.

##### Returns

[`HttpServer`](../../common/type-aliases/HttpServer.md) \| `undefined`

## Methods

### close()

> **close**(): `Promise`\<`void`\>

Unmounts the endpoint, or closes its own server.

#### Returns

`Promise`\<`void`\>

***

### listen()

> **listen**(`port`): `Promise`\<`Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\>\>

Opens its own server.

#### Parameters

##### port

`number`

The port of the server.

#### Returns

`Promise`\<`Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\>\>

The server.

***

### mountOn()

> **mountOn**(`server`): `void`

Mounts the endpoint on an existing server.

#### Parameters

##### server

[`HttpServer`](../../common/type-aliases/HttpServer.md)

The server, such as the server of the HTTP plugin.

#### Returns

`void`

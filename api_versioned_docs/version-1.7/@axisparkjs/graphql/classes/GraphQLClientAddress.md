# Class: GraphQLClientAddress

Resolves the address of the clients of the GraphQL plugin from the address of their socket and the `X-Forwarded-For` header, with the
same rules as the `trustProxy` option of the HTTP plugin.

## Constructors

### Constructor

> **new GraphQLClientAddress**(`option`): `GraphQLClientAddress`

#### Parameters

##### option

`TrustProxyOption` \| `undefined`

The trusted proxies. `false` or `undefined` trusts no proxy.

#### Returns

`GraphQLClientAddress`

## Methods

### resolve()

> **resolve**(`address`, `headers`): `string` \| `undefined`

Resolves the address of a client.

#### Parameters

##### address

`string` \| `undefined`

The address of the socket.

##### headers

`Readonly`\<`Record`\<`string`, `string` \| `string`[] \| `undefined`\>\>

The headers of the request.

#### Returns

`string` \| `undefined`

The address of the client.

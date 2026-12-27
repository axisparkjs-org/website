# Function: resolveClientAddress()

> **resolveClientAddress**(`address`, `headers`, `trust?`): `string` \| `undefined`

Resolves the address of a client from the address of its socket and the `X-Forwarded-For` header of its handshake.

## Parameters

### address

`string` \| `undefined`

The address of the socket.

### headers

`Record`\<`string`, `string` \| `string`[] \| `undefined`\>

The headers of the handshake.

### trust?

[`TrustProxyFunction`](../type-aliases/TrustProxyFunction.md)

The trust function, or undefined when no proxy is trusted.

## Returns

`string` \| `undefined`

The address of the client.

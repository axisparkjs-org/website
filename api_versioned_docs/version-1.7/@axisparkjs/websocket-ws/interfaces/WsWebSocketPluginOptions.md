# Interface: WsWebSocketPluginOptions

The options of the WebSocket plugin with the `ws` adapter. The `connectTimeout` and `serveClient` options are not available, because they
only make sense for Socket.IO.

## Extends

- `Omit`\<[`WebSocketPluginOptions`](../../websocket/interfaces/WebSocketPluginOptions.md), `"connectTimeout"` \| `"serveClient"`\>

## Properties

### adapter

> **adapter**: [`WebSocketAdapterClass`](../../websocket/type-aliases/WebSocketAdapterClass.md)

#### Inherited from

`Omit.adapter`

***

### heartbeatInterval?

> `optional` **heartbeatInterval?**: `number`

The milliseconds between the pings sent to each connection. A connection that has not answered a ping when the next one is due is
closed. Defaults to 30000, and `0` disables the heartbeat.

***

### maxPayload?

> `optional` **maxPayload?**: `number`

The maximum size of a message in bytes. A connection that sends a bigger one is closed with the code `1009`. Defaults to 1 MiB.

***

### path?

> `optional` **path?**: `string`

#### Inherited from

`Omit.path`

***

### perMessageDeflate?

> `optional` **perMessageDeflate?**: `boolean`

Whether to compress the messages with the `permessage-deflate` extension, when the client supports it. Defaults to `false`, because
the compression increases the CPU and memory used by each connection.

***

### plugin

> **plugin**: [`PluginType`](../../core/interfaces/PluginType.md)

#### Inherited from

`Omit.plugin`

***

### port?

> `optional` **port?**: `number`

#### Inherited from

`Omit.port`

***

### rateLimit?

> `optional` **rateLimit?**: `boolean`

#### Inherited from

`Omit.rateLimit`

***

### rateLimitOptions?

> `optional` **rateLimitOptions?**: [`WebSocketRateLimitOptions`](../../websocket/interfaces/WebSocketRateLimitOptions.md)

#### Inherited from

`Omit.rateLimitOptions`

***

### timeout?

> `optional` **timeout?**: `boolean`

#### Inherited from

`Omit.timeout`

***

### timeoutOptions?

> `optional` **timeoutOptions?**: [`WebSocketTimeoutOptions`](../../websocket/interfaces/WebSocketTimeoutOptions.md)

#### Inherited from

`Omit.timeoutOptions`

***

### trustProxy?

> `optional` **trustProxy?**: [`TrustProxyOption`](../../http/type-aliases/TrustProxyOption.md)

#### Inherited from

`Omit.trustProxy`

***

### useHttpPluginServer

> **useHttpPluginServer**: `boolean`

#### Inherited from

`Omit.useHttpPluginServer`

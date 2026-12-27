# Function: compileTrustProxy()

> **compileTrustProxy**(`option`): [`TrustProxyFunction`](../type-aliases/TrustProxyFunction.md) \| `undefined`

Compiles the `trustProxy` option of the plugin, used by the WebSocket adapters to implement `WebSocketConnection.remoteAddress`, with the same rules as the `trust proxy` setting of Express, which is used by the HTTP plugin.

## Parameters

### option

[`TrustProxyOption`](../../http/type-aliases/TrustProxyOption.md) \| `undefined`

The trusted proxies. `false` or `undefined` trusts no proxy.

## Returns

[`TrustProxyFunction`](../type-aliases/TrustProxyFunction.md) \| `undefined`

The trust function, or undefined when no proxy is trusted.

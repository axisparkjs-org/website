# Type Alias: HttpUpgradeListener

> **HttpUpgradeListener** = (`req`, `socket`, `head`) => `void`

A listener of the `upgrade` events of a Node.js HTTP server, such as a WebSocket handshake.

## Parameters

### req

`IncomingMessage`

### socket

`Duplex`

### head

`Buffer`

## Returns

`void`

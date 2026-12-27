# Class: WsWebSocketAdapter

A WebSocket adapter for the standard protocol, based on `ws`. Any standard client can connect to it, and the messages are JSON envelopes
(`WsEnvelope`). The namespaces are paths: the connections to `<path>/chat` belong to the `/chat` namespace.

## Implements

- [`WebSocketAdapter`](../../websocket/interfaces/WebSocketAdapter.md)

## Constructors

### Constructor

> **new WsWebSocketAdapter**(`options`, `logger`): `WsWebSocketAdapter`

#### Parameters

##### options

[`WsWebSocketPluginOptions`](../interfaces/WsWebSocketPluginOptions.md)

##### logger

[`Logger`](../../logger/classes/Logger.md)

#### Returns

`WsWebSocketAdapter`

## Properties

### DEFAULT\_HEARTBEAT\_INTERVAL

> `readonly` `static` **DEFAULT\_HEARTBEAT\_INTERVAL**: `30000` = `30_000`

The default milliseconds between the pings.

***

### DEFAULT\_MAX\_PAYLOAD

> `readonly` `static` **DEFAULT\_MAX\_PAYLOAD**: `number`

The default maximum size of a message, in bytes.

## Methods

### getRegisteredEvents()

> **getRegisteredEvents**(): readonly [`WebSocketEventDefinition`](../../websocket/classes/WebSocketEventDefinition.md)[]

Retrieves the registered events from the adapter.

#### Returns

readonly [`WebSocketEventDefinition`](../../websocket/classes/WebSocketEventDefinition.md)[]

An array of event definitions that have been registered with the adapter.

#### Implementation of

[`WebSocketAdapter`](../../websocket/interfaces/WebSocketAdapter.md).[`getRegisteredEvents`](../../websocket/interfaces/WebSocketAdapter.md#getregisteredevents)

***

### initialize()

> **initialize**(`server?`): `void`

Initializes the WebSocket adapter.

#### Parameters

##### server?

[`HttpServer`](../../common/type-aliases/HttpServer.md)

The HTTP server to use for the WebSocket connection. If not provided, the adapter will create its own.

#### Returns

`void`

A promise that resolves when the adapter has been initialized, or void if the operation is synchronous.

#### Implementation of

[`WebSocketAdapter`](../../websocket/interfaces/WebSocketAdapter.md).[`initialize`](../../websocket/interfaces/WebSocketAdapter.md#initialize)

***

### registerEvents()

> **registerEvents**(`events`): `void`

Registers the provided events with the adapter.

#### Parameters

##### events

readonly [`WebSocketEventDefinition`](../../websocket/classes/WebSocketEventDefinition.md)[]

An array of event definitions to be registered.

#### Returns

`void`

A promise that resolves when the events have been registered, or void if the operation is synchronous.

#### Implementation of

[`WebSocketAdapter`](../../websocket/interfaces/WebSocketAdapter.md).[`registerEvents`](../../websocket/interfaces/WebSocketAdapter.md#registerevents)

***

### start()

> **start**(): `Promise`\<`void`\>

Starts the heartbeat and, when the server is not the server of the HTTP plugin, listens on the configured port.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the server is listening, and rejects with the `listen` error, such as `EADDRINUSE`.

#### Implementation of

[`WebSocketAdapter`](../../websocket/interfaces/WebSocketAdapter.md).[`start`](../../websocket/interfaces/WebSocketAdapter.md#start)

***

### stop()

> **stop**(): `Promise`\<`void`\>

Closes every connection with the code `1001` and stops the server, unless it is the server of the HTTP plugin. The connections whose
client does not answer the close are terminated after 5 seconds.

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`WebSocketAdapter`](../../websocket/interfaces/WebSocketAdapter.md).[`stop`](../../websocket/interfaces/WebSocketAdapter.md#stop)

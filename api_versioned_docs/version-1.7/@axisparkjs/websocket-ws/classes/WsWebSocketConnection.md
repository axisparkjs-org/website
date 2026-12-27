# Class: WsWebSocketConnection

A connection of the `ws` adapter. There is one per socket, shared by all its events.

## Implements

- [`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md)

## Constructors

### Constructor

> **new WsWebSocketConnection**(`socket`, `namespace`, `remoteAddress`, `registry`): `WsWebSocketConnection`

#### Parameters

##### socket

`WebSocket`

The socket of the connection.

##### namespace

`string`

The namespace of the connection.

##### remoteAddress

`string` \| `undefined`

The address of the client.

##### registry

`WsRoomRegistry`\<`WsWebSocketConnection`\>

The rooms of the namespace. The connection joins the room of its own id, as in Socket.IO, and leaves every room when it is closed.

#### Returns

`WsWebSocketConnection`

## Properties

### id

> `readonly` **id**: `` `${string}-${string}-${string}-${string}-${string}` ``

Unique identifier for this connection.

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`id`](../../websocket/interfaces/WebSocketConnection.md#id)

***

### namespace

> `readonly` **namespace**: `string`

The namespace of the connection.

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`namespace`](../../websocket/interfaces/WebSocketConnection.md#namespace)

***

### remoteAddress

> `readonly` **remoteAddress**: `string` \| `undefined`

The address of the client.

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`remoteAddress`](../../websocket/interfaces/WebSocketConnection.md#remoteaddress)

***

### signal

> `readonly` **signal**: `AbortSignal`

Aborted with a `ClientDisconnectedError` when the socket is closed.

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`signal`](../../websocket/interfaces/WebSocketConnection.md#signal)

## Accessors

### closing

#### Get Signature

> **get** **closing**(): `boolean`

Whether the server has closed the connection, so the messages that are still received from the client must be ignored.

##### Returns

`boolean`

***

### connected

#### Get Signature

> **get** **connected**(): `boolean`

Whether the underlying transport connection is still open.

##### Returns

`boolean`

Whether the underlying transport connection is still open.

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`connected`](../../websocket/interfaces/WebSocketConnection.md#connected)

***

### rooms

#### Get Signature

> **get** **rooms**(): readonly `string`[]

Rooms/channels this connection currently belongs to, if the adapter supports them.

##### Returns

readonly `string`[]

Rooms/channels this connection currently belongs to, if the adapter supports them.

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`rooms`](../../websocket/interfaces/WebSocketConnection.md#rooms)

## Methods

### broadcast()

> **broadcast**\<`TData`\>(`room`, `event`, `data?`): `void`

Sends an event to the other connections of a room of the namespace. As in the Socket.IO adapter, this connection does not receive it.

#### Type Parameters

##### TData

`TData` = `unknown`

#### Parameters

##### room

`string`

##### event

`string`

##### data?

`TData`

#### Returns

`void`

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`broadcast`](../../websocket/interfaces/WebSocketConnection.md#broadcast)

***

### close()

> **close**(`code?`, `reason?`): `void`

Closes the connection.

#### Parameters

##### code?

`number` = `1000`

The close code: `1000` (the default), another code of the protocol that can be sent, or a code of the application between `3000` and `4999`.

##### reason?

`string`

The reason, of up to 123 bytes.

#### Returns

`void`

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`close`](../../websocket/interfaces/WebSocketConnection.md#close)

***

### emit()

> **emit**\<`TData`\>(`event`, `data?`): `void`

Sends an event with a payload to this connection only.

#### Type Parameters

##### TData

`TData` = `unknown`

#### Parameters

##### event

`string`

##### data?

`TData`

#### Returns

`void`

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`emit`](../../websocket/interfaces/WebSocketConnection.md#emit)

***

### join()

> **join**(`room`): `void`

Joins a room/channel, if supported by the underlying adapter.

#### Parameters

##### room

`string`

#### Returns

`void`

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`join`](../../websocket/interfaces/WebSocketConnection.md#join)

***

### leave()

> **leave**(`room`): `void`

Leaves a room/channel, if supported by the underlying adapter.

#### Parameters

##### room

`string`

#### Returns

`void`

#### Implementation of

[`WebSocketConnection`](../../websocket/interfaces/WebSocketConnection.md).[`leave`](../../websocket/interfaces/WebSocketConnection.md#leave)

***

### send()

> **send**(`envelope`): `void`

Sends an envelope to the client. It does nothing when the connection is not open.

#### Parameters

##### envelope

[`WsEnvelope`](../interfaces/WsEnvelope.md)

The envelope to send.

#### Returns

`void`

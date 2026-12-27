# Class: WsWebSocketMessage

A message received by the `ws` adapter.

## Implements

- [`WebSocketMessage`](../../websocket/interfaces/WebSocketMessage.md)\<`any`\>

## Constructors

### Constructor

> **new WsWebSocketMessage**(`envelope`, `raw`, `reply`): `WsWebSocketMessage`

#### Parameters

##### envelope

[`WsEnvelope`](../interfaces/WsEnvelope.md)

The envelope of the message.

##### raw

`string`

The text of the message, as it was received.

##### reply

(`envelope`) => `void`

Sends an envelope to the client that sent the message.

#### Returns

`WsWebSocketMessage`

## Properties

### ack?

> `readonly` `optional` **ack?**: (`response?`) => `void`

Sends the acknowledgement of the message. It is undefined when the message has no `id`, and only the first call sends it.

#### Parameters

##### response?

`unknown`

#### Returns

`void`

#### Implementation of

[`WebSocketMessage`](../../websocket/interfaces/WebSocketMessage.md).[`ack`](../../websocket/interfaces/WebSocketMessage.md#ack)

***

### raw

> `readonly` **raw**: `string`

The text of the message, as it was received.

#### Implementation of

[`WebSocketMessage`](../../websocket/interfaces/WebSocketMessage.md).[`raw`](../../websocket/interfaces/WebSocketMessage.md#raw)

## Accessors

### data

#### Get Signature

> **get** **data**(): `any`

Payload sent with the event, already parsed/deserialized.

##### Returns

`any`

Payload sent with the event, already parsed/deserialized.

#### Implementation of

[`WebSocketMessage`](../../websocket/interfaces/WebSocketMessage.md).[`data`](../../websocket/interfaces/WebSocketMessage.md#data)

***

### event

#### Get Signature

> **get** **event**(): `string`

Name of the event received (e.g. 'chat:send', 'user:typing').

##### Returns

`string`

Name of the event received (e.g. 'chat:send', 'user:typing').

#### Implementation of

[`WebSocketMessage`](../../websocket/interfaces/WebSocketMessage.md).[`event`](../../websocket/interfaces/WebSocketMessage.md#event)

## Methods

### parse()

> `static` **parse**(`raw`): [`WsEnvelope`](../interfaces/WsEnvelope.md) \| `undefined`

Parses the text of a message.

#### Parameters

##### raw

`string`

The text of the message.

#### Returns

[`WsEnvelope`](../interfaces/WsEnvelope.md) \| `undefined`

The envelope, or undefined when the text is not valid JSON or has no `event`. An `id` that is not a string or a number is ignored.

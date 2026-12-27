# Interface: WsEnvelope

The JSON envelope of the messages. The standard WebSocket protocol has no event names or acknowledgements, so they are sent in it.

## Properties

### data?

> `optional` **data?**: `unknown`

The payload of the event.

***

### event

> **event**: `string`

The name of the event. It is `ack` in the acknowledgements sent by the server.

***

### id?

> `optional` **id?**: `string` \| `number`

The identifier chosen by the client to receive an acknowledgement, which is sent with the same `id`.

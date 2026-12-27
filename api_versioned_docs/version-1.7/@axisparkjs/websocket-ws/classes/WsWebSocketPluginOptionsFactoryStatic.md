# Class: WsWebSocketPluginOptionsFactoryStatic

A factory of the options of the WebSocket plugin with the `ws` adapter, which completes the given options with the default values.

## Implements

- [`Factory`](../../common/interfaces/Factory.md)\<[`WsWebSocketPluginOptions`](../interfaces/WsWebSocketPluginOptions.md)\>

## Constructors

### Constructor

> **new WsWebSocketPluginOptionsFactoryStatic**(): `WsWebSocketPluginOptionsFactoryStatic`

#### Returns

`WsWebSocketPluginOptionsFactoryStatic`

## Methods

### create()

> **create**(`options?`): [`WsWebSocketPluginOptions`](../interfaces/WsWebSocketPluginOptions.md)

Creates the options of the plugin.

#### Parameters

##### options?

`Partial`\<`Omit`\<[`WsWebSocketPluginOptions`](../interfaces/WsWebSocketPluginOptions.md), `"adapter"` \| `"plugin"`\>\>

The options that override the default values.

#### Returns

[`WsWebSocketPluginOptions`](../interfaces/WsWebSocketPluginOptions.md)

The options of the plugin.

#### Implementation of

[`Factory`](../../common/interfaces/Factory.md).[`create`](../../common/interfaces/Factory.md#create)

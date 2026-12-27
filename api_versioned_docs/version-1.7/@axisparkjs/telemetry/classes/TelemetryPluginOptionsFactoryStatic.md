# Class: TelemetryPluginOptionsFactoryStatic

A factory for creating TelemetryPluginOptions instances.

## Implements

- [`Factory`](../../common/interfaces/Factory.md)\<[`TelemetryPluginOptions`](../interfaces/TelemetryPluginOptions.md)\>

## Constructors

### Constructor

> **new TelemetryPluginOptionsFactoryStatic**(): `TelemetryPluginOptionsFactoryStatic`

#### Returns

`TelemetryPluginOptionsFactoryStatic`

## Methods

### create()

> **create**(`options?`): [`TelemetryPluginOptions`](../interfaces/TelemetryPluginOptions.md)

#### Parameters

##### options?

`Omit`\<[`TelemetryPluginOptions`](../interfaces/TelemetryPluginOptions.md), `"plugin"`\> = `{}`

#### Returns

[`TelemetryPluginOptions`](../interfaces/TelemetryPluginOptions.md)

#### Implementation of

[`Factory`](../../common/interfaces/Factory.md).[`create`](../../common/interfaces/Factory.md#create)

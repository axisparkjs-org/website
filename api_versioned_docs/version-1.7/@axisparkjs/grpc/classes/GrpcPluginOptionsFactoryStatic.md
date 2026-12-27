# Class: GrpcPluginOptionsFactoryStatic

A factory class for creating the gRPC plugin options with their default values, allowing optional overrides.

## Implements

- [`Factory`](../../common/interfaces/Factory.md)\<[`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md)\>

## Constructors

### Constructor

> **new GrpcPluginOptionsFactoryStatic**(): `GrpcPluginOptionsFactoryStatic`

#### Returns

`GrpcPluginOptionsFactoryStatic`

## Methods

### create()

> **create**(`options?`): [`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md)

#### Parameters

##### options?

`Partial`\<`Omit`\<[`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md), `"plugin"`\>\>

#### Returns

[`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md)

#### Implementation of

[`Factory`](../../common/interfaces/Factory.md).[`create`](../../common/interfaces/Factory.md#create)

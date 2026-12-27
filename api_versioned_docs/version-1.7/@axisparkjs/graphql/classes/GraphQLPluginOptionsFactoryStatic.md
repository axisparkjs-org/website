# Class: GraphQLPluginOptionsFactoryStatic

A factory class for creating the GraphQL plugin options with their default values, allowing optional overrides.

## Implements

- [`Factory`](../../common/interfaces/Factory.md)\<[`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md)\>

## Constructors

### Constructor

> **new GraphQLPluginOptionsFactoryStatic**(): `GraphQLPluginOptionsFactoryStatic`

#### Returns

`GraphQLPluginOptionsFactoryStatic`

## Methods

### create()

> **create**(`options?`): [`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md)

#### Parameters

##### options?

`Partial`\<`Omit`\<[`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md), `"plugin"`\>\>

#### Returns

[`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md)

#### Implementation of

[`Factory`](../../common/interfaces/Factory.md).[`create`](../../common/interfaces/Factory.md#create)

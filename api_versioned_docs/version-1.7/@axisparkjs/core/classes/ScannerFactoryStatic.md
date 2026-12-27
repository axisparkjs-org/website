# Class: ScannerFactoryStatic

Static factory class for creating the scanner of an application. This class implements the Factory interface.

## Implements

- [`Factory`](../../common/interfaces/Factory.md)\<[`Scanner`](../interfaces/Scanner.md)\>

## Constructors

### Constructor

> **new ScannerFactoryStatic**(): `ScannerFactoryStatic`

#### Returns

`ScannerFactoryStatic`

## Methods

### create()

> **create**(`config`, `privateConfig?`, `logger?`): [`Scanner`](../interfaces/Scanner.md)

Creates the scanner of an application.

#### Parameters

##### config

`Pick`\<[`AxiSparkConfig`](../interfaces/AxiSparkConfig.md), `"basePath"` \| `"scanner"`\>

The configuration of the application, with its `basePath` and the `include` and `exclude` patterns.

##### privateConfig?

[`AxiSparkPrivateConfig`](../interfaces/AxiSparkPrivateConfig.md) = `{}`

The private configuration of the application, with the type of scanner.

##### logger?

`Logger`

The logger of the application.

#### Returns

[`Scanner`](../interfaces/Scanner.md)

The scanner.

#### Implementation of

[`Factory`](../../common/interfaces/Factory.md).[`create`](../../common/interfaces/Factory.md#create)

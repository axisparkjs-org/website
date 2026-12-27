# Class: ManifestReader

Reads and validates the module manifest of a built application.

## Constructors

### Constructor

> **new ManifestReader**(`manifestPath`): `ManifestReader`

Creates a new reader.

#### Parameters

##### manifestPath

`string`

The path of the manifest.

#### Returns

`ManifestReader`

## Methods

### read()

> **read**(): `Promise`\<[`ScannerManifest`](../interfaces/ScannerManifest.md)\>

Reads the manifest.

#### Returns

`Promise`\<[`ScannerManifest`](../interfaces/ScannerManifest.md)\>

The manifest.

#### Throws

InvalidManifestError when the manifest is missing, is not valid or has an unknown version.

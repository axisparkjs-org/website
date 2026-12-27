# Class: ManifestGenerator

Generates the module manifest of a built application. It is used by `axispark build`.

```typescript
const manifest = await new ManifestGenerator().generate('dist');
```

## Constructors

### Constructor

> **new ManifestGenerator**(`generator?`): `ManifestGenerator`

Creates a new generator.

#### Parameters

##### generator?

`string` = `'@axisparkjs/core'`

The package that generates the manifests, written in them.

#### Returns

`ManifestGenerator`

## Methods

### generate()

> **generate**(`outDir`): `Promise`\<[`ScannerManifest`](../interfaces/ScannerManifest.md)\>

Generates a manifest with every candidate module of an output folder. It does not write the file.

#### Parameters

##### outDir

`string`

The output folder, that is, the `basePath` of the built application.

#### Returns

`Promise`\<[`ScannerManifest`](../interfaces/ScannerManifest.md)\>

The manifest.

# Class: ScannerFilter

Selects, without reading the file system, the same files as `fast-glob` with the patterns of a scanner. Each pattern is compiled once, when the filter is created.

## Constructors

### Constructor

> **new ScannerFilter**(`root`, `options?`): `ScannerFilter`

Creates a new filter.

#### Parameters

##### root

`string`

The folder that the patterns are relative to.

##### options?

[`ScannerOptions`](../interfaces/ScannerOptions.md) = `{}`

The options of the scanner.

#### Returns

`ScannerFilter`

## Methods

### matches()

> **matches**(`file`): `boolean`

Checks whether a file has to be loaded.

#### Parameters

##### file

`string`

The path of the file, relative to the root and with `/` separators.

#### Returns

`boolean`

`true` if the file matches the `include` patterns and none of the exclusions.

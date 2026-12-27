# Class: ScannerPatterns

The glob patterns of a scanner: its options with the default patterns applied. Every scanner uses them, so they all load the same files.

## Constructors

### Constructor

> **new ScannerPatterns**(`options?`): `ScannerPatterns`

Creates the patterns of a scanner.

#### Parameters

##### options?

[`ScannerOptions`](../interfaces/ScannerOptions.md) = `{}`

The options of the scanner.

#### Returns

`ScannerPatterns`

## Properties

### exclude

> `readonly` **exclude**: `string`[]

The glob patterns of the files to ignore.

***

### include

> `readonly` **include**: `string`[]

The glob patterns of the files to load.

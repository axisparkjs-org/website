# Class: OpenApiDocumentDefinition

A class for defining the structure of an OpenAPI document.

## Constructors

### Constructor

> **new OpenApiDocumentDefinition**(`document`): `OpenApiDocumentDefinition`

#### Parameters

##### document

`object`

#### Returns

`OpenApiDocumentDefinition`

## Methods

### toJson()

> **toJson**(`pretty?`): `string`

Returns the OpenAPI document as a JSON string.

#### Parameters

##### pretty?

`boolean` = `true`

Whether to format the JSON string with indentation.

#### Returns

`string`

The OpenAPI document as a JSON string.

***

### toObject()

> **toObject**(): `object`

Returns the OpenAPI document as an object.

#### Returns

`object`

The OpenAPI document.

***

### toYaml()

> **toYaml**(`indent?`): `string`

Returns the OpenAPI document as a YAML string.

#### Parameters

##### indent?

`number` = `2`

The number of spaces to use for indentation.

#### Returns

`string`

The OpenAPI document as a YAML string.

***

### writeToFile()

> **writeToFile**(`path`, `format?`): `Promise`\<`void`\>

Writes the OpenAPI document to a file, and creates its folder if it does not exist.

#### Parameters

##### path

`string`

The path of the file, relative to the current working directory or absolute.

##### format?

[`OpenApiDocumentFormat`](../type-aliases/OpenApiDocumentFormat.md)

The format of the file. By default, `yaml` for the `.yaml` and `.yml` extensions, and `json` for the rest.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the file is written.

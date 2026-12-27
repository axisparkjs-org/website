# Class: OpenApiUiGenerator

Generates the HTML page of the documentation UI. The page loads the tool from a CDN, or from `uiAssetsUrl`, and points it to the
OpenAPI document, so the plugin needs no dependency on the tools. The page needs a Content Security Policy that allows the scripts and
styles of the CDN, and an inline script.

## Constructors

### Constructor

> **new OpenApiUiGenerator**(): `OpenApiUiGenerator`

#### Returns

`OpenApiUiGenerator`

## Methods

### generate()

> **generate**(`options`): `string`

Generates the documentation page.

#### Parameters

##### options

[`OpenApiUiPageOptions`](../interfaces/OpenApiUiPageOptions.md)

The options of the page.

#### Returns

`string`

The HTML of the page.

# Class: OpenApiDocumentGenerator

A generator for creating OpenAPI 3.1 document definitions based on route definitions and metadata.
The generator never changes the metadata, and each call of `generate` starts from an empty state, so the same routes always produce the same document.

## Implements

- [`Generator`](../../common/interfaces/Generator.md)\<[`OpenApiDocumentDefinition`](OpenApiDocumentDefinition.md)\>

## Constructors

### Constructor

> **new OpenApiDocumentGenerator**(`options`, `parameterGenerator`, `httpOptions?`): `OpenApiDocumentGenerator`

#### Parameters

##### options

[`OpenApiPluginOptions`](../interfaces/OpenApiPluginOptions.md)

##### parameterGenerator

[`ParameterGenerator`](../../engine/classes/ParameterGenerator.md)

##### httpOptions?

[`HttpPluginOptions`](../../http/interfaces/HttpPluginOptions.md)

#### Returns

`OpenApiDocumentGenerator`

## Methods

### generate()

> **generate**(`routes`): [`OpenApiDocumentDefinition`](OpenApiDocumentDefinition.md)

Generates an OpenAPI document definition based on the provided route definitions.

#### Parameters

##### routes

readonly [`RouteDefinition`](../../http/classes/RouteDefinition.md)[]

An array of route definitions for which to generate OpenAPI documentation.

#### Returns

[`OpenApiDocumentDefinition`](OpenApiDocumentDefinition.md)

An `OpenApiDocumentDefinition` instance representing the generated OpenAPI document.

#### Implementation of

[`Generator`](../../common/interfaces/Generator.md).[`generate`](../../common/interfaces/Generator.md#generate)

***

### extractFormatFromMetadata()

> `static` **extractFormatFromMetadata**(`target`, `propertyKey`, `parameterIndex?`): `string` \| `undefined`

Returns the OpenAPI format implied by the TypeScript type of a property or a parameter: `date-time` for `Date`.

#### Parameters

##### target

[`ClassType`](../../common/type-aliases/ClassType.md)

The class of the property or method.

##### propertyKey

`string` \| `symbol`

The name of the property or method.

##### parameterIndex?

`number`

The index of the parameter, for the parameters of a method.

#### Returns

`string` \| `undefined`

The format, or `undefined` when the type does not imply one.

***

### extractTypeFromMetadata()

> `static` **extractTypeFromMetadata**(`target`, `propertyKey`, `parameterIndex?`): `"string"` \| `"number"` \| `"boolean"` \| [`ClassType`](../../common/type-aliases/ClassType.md) \| `"array"`

Returns the OpenAPI type of a property or a parameter from its TypeScript type.

#### Parameters

##### target

[`ClassType`](../../common/type-aliases/ClassType.md)

The class of the property or method.

##### propertyKey

`string` \| `symbol`

The name of the property or method.

##### parameterIndex?

`number`

The index of the parameter, for the parameters of a method.

#### Returns

`"string"` \| `"number"` \| `"boolean"` \| [`ClassType`](../../common/type-aliases/ClassType.md) \| `"array"`

The primitive OpenAPI type, or the class for the other types.

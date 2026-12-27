# Type Alias: OpenApiParameterOptions

> **OpenApiParameterOptions** = [`OptionalType`](OptionalType.md)\<[`OpenApiObjectMetadata`](OpenApiObjectMetadata.md)\> & `object`

The options of a parameter declared with `@OpenApiParam()`, `@OpenApiQuery()`, `@OpenApiHeader()` or `@OpenApiCookie()`. `description`,
`required`, `deprecated`, `example` and `examples` describe the parameter; the other options describe its schema, and `type` can be
omitted to keep the type inferred from the signature of the method.

## Type Declaration

### deprecated?

> `optional` **deprecated?**: `boolean`

Whether the parameter is deprecated.

### examples?

> `optional` **examples?**: `Record`\<`string`, [`OpenApiExample`](../interfaces/OpenApiExample.md)\>

Named examples of the parameter.

### name

> **name**: `string`

The name of the parameter. A parameter of the signature with the same name and location is completed instead of added.

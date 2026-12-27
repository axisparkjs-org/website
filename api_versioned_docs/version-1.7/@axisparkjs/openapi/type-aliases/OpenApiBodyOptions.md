# Type Alias: OpenApiBodyOptions

> **OpenApiBodyOptions** = [`OptionalType`](OptionalType.md)\<[`OpenApiObjectMetadata`](OpenApiObjectMetadata.md)\> & `object`

The options of the request body declared with `@OpenApiBody()`. `description`, `required`, `contentType` and `examples` describe the
body; the other options describe its schema, and `type` can be omitted to keep the type of the `@Body()` parameter.

## Type Declaration

### contentType?

> `optional` **contentType?**: `string` \| `string`[]

The media types of the body. Defaults to `application/json`.

### examples?

> `optional` **examples?**: `Record`\<`string`, [`OpenApiExample`](../interfaces/OpenApiExample.md)\>

Named examples of the body.

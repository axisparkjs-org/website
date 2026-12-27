# Type Alias: OpenApiResponseMetadata

> **OpenApiResponseMetadata** = [`OptionalType`](OptionalType.md)\<[`OpenApiObjectMetadata`](OpenApiObjectMetadata.md)\> & `object` & [`MetadataFromMethod`](../../common/interfaces/MetadataFromMethod.md)

The metadata of a response declared with `@OpenApiResponse()`. Without `statusCode`, it only sets the schema of the default success
response of the route.

## Type Declaration

### examples?

> `optional` **examples?**: `Record`\<`string`, [`OpenApiExample`](../interfaces/OpenApiExample.md)\>

Named examples of the response body.

### statusCode?

> `optional` **statusCode?**: `number` \| `"default"`

# Interface: OpenApiOperationSecurity

The security of one operation of the OpenAPI document.

## Properties

### responses

> **responses**: `Record`\<`string`, \{ `description`: `string`; \}\>

The `401` and `403` responses of a secured operation, or an empty object.

***

### security?

> `optional` **security?**: [`OpenApiSecurityRequirement`](../type-aliases/OpenApiSecurityRequirement.md)[]

The security requirements of the operation, or `undefined` for a public operation.

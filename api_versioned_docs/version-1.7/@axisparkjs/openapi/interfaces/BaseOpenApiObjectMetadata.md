# Interface: BaseOpenApiObjectMetadata

## Extended by

- [`StringApiObjectMetadata`](StringApiObjectMetadata.md)
- [`NumberApiObjectMetadata`](NumberApiObjectMetadata.md)
- [`BooleanApiObjectMetadata`](BooleanApiObjectMetadata.md)
- [`ClassApiObjectMetadata`](ClassApiObjectMetadata.md)
- [`MapApiObjectMetadata`](MapApiObjectMetadata.md)
- [`ArrayApiObjectMetadata`](ArrayApiObjectMetadata.md)

## Properties

### allOf?

> `optional` **allOf?**: [`OpenApiObjectMetadata`](../type-aliases/OpenApiObjectMetadata.md)[]

The value must match all these schemas.

***

### anyOf?

> `optional` **anyOf?**: [`OpenApiObjectMetadata`](../type-aliases/OpenApiObjectMetadata.md)[]

The value must match at least one of these schemas.

***

### deprecated?

> `optional` **deprecated?**: `boolean`

Whether the value is deprecated.

***

### description?

> `optional` **description?**: `string`

***

### discriminator?

> `optional` **discriminator?**: [`OpenApiDiscriminatorMetadata`](OpenApiDiscriminatorMetadata.md)

The discriminator of `oneOf` or `anyOf`.

***

### enum?

> `optional` **enum?**: [`OpenApiEnumValues`](../type-aliases/OpenApiEnumValues.md)

The allowed values: a list, or a TypeScript enum such as `enum: Status`. Without `type` in `@OpenApiProperty()`, the type is
inferred from the values.

***

### enumName?

> `optional` **enumName?**: `string`

The name of a reusable schema for the enum, written to `components.schemas` and referenced with `$ref`.

***

### nullable?

> `optional` **nullable?**: `boolean`

Whether the value can be `null`. It is documented as `type: [<type>, 'null']`, or as `anyOf` with a `null` schema for references.

***

### oneOf?

> `optional` **oneOf?**: [`OpenApiObjectMetadata`](../type-aliases/OpenApiObjectMetadata.md)[]

The value must match exactly one of these schemas.

***

### readOnly?

> `optional` **readOnly?**: `boolean`

Whether the value is only returned by the API, and never sent.

***

### required?

> `optional` **required?**: `boolean`

Whether the property is required. It is documented in the `required` list of the object that contains the property.

***

### title?

> `optional` **title?**: `string`

A title of the schema.

***

### writeOnly?

> `optional` **writeOnly?**: `boolean`

Whether the value is only sent to the API, and never returned.

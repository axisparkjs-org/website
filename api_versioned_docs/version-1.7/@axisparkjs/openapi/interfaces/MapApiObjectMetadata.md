# Interface: MapApiObjectMetadata

A map, or record, with keys of type string: `additionalProperties` describes its values.

## Extends

- [`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md)

## Properties

### additionalProperties?

> `optional` **additionalProperties?**: `boolean` \| [`OpenApiObjectMetadata`](../type-aliases/OpenApiObjectMetadata.md)

The schema of the values, or `true` for any value.

***

### allOf?

> `optional` **allOf?**: [`OpenApiObjectMetadata`](../type-aliases/OpenApiObjectMetadata.md)[]

The value must match all these schemas.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`allOf`](BaseOpenApiObjectMetadata.md#allof)

***

### anyOf?

> `optional` **anyOf?**: [`OpenApiObjectMetadata`](../type-aliases/OpenApiObjectMetadata.md)[]

The value must match at least one of these schemas.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`anyOf`](BaseOpenApiObjectMetadata.md#anyof)

***

### deprecated?

> `optional` **deprecated?**: `boolean`

Whether the value is deprecated.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`deprecated`](BaseOpenApiObjectMetadata.md#deprecated)

***

### description?

> `optional` **description?**: `string`

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`description`](BaseOpenApiObjectMetadata.md#description)

***

### discriminator?

> `optional` **discriminator?**: [`OpenApiDiscriminatorMetadata`](OpenApiDiscriminatorMetadata.md)

The discriminator of `oneOf` or `anyOf`.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`discriminator`](BaseOpenApiObjectMetadata.md#discriminator)

***

### enum?

> `optional` **enum?**: [`OpenApiEnumValues`](../type-aliases/OpenApiEnumValues.md)

The allowed values: a list, or a TypeScript enum such as `enum: Status`. Without `type` in `@OpenApiProperty()`, the type is
inferred from the values.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`enum`](BaseOpenApiObjectMetadata.md#enum)

***

### enumName?

> `optional` **enumName?**: `string`

The name of a reusable schema for the enum, written to `components.schemas` and referenced with `$ref`.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`enumName`](BaseOpenApiObjectMetadata.md#enumname)

***

### example?

> `optional` **example?**: `object`

***

### maxProperties?

> `optional` **maxProperties?**: `number`

***

### minProperties?

> `optional` **minProperties?**: `number`

***

### nullable?

> `optional` **nullable?**: `boolean`

Whether the value can be `null`. It is documented as `type: [<type>, 'null']`, or as `anyOf` with a `null` schema for references.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`nullable`](BaseOpenApiObjectMetadata.md#nullable)

***

### oneOf?

> `optional` **oneOf?**: [`OpenApiObjectMetadata`](../type-aliases/OpenApiObjectMetadata.md)[]

The value must match exactly one of these schemas.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`oneOf`](BaseOpenApiObjectMetadata.md#oneof)

***

### readOnly?

> `optional` **readOnly?**: `boolean`

Whether the value is only returned by the API, and never sent.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`readOnly`](BaseOpenApiObjectMetadata.md#readonly)

***

### required?

> `optional` **required?**: `boolean`

Whether the property is required. It is documented in the `required` list of the object that contains the property.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`required`](BaseOpenApiObjectMetadata.md#required)

***

### title?

> `optional` **title?**: `string`

A title of the schema.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`title`](BaseOpenApiObjectMetadata.md#title)

***

### type

> **type**: `"object"`

***

### writeOnly?

> `optional` **writeOnly?**: `boolean`

Whether the value is only sent to the API, and never returned.

#### Inherited from

[`BaseOpenApiObjectMetadata`](BaseOpenApiObjectMetadata.md).[`writeOnly`](BaseOpenApiObjectMetadata.md#writeonly)

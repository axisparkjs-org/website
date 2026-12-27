# Interface: OpenApiOperationMetadata

The description of an operation, declared with `@OpenApiOperation()`.

## Extends

- [`MetadataFromMethod`](../../common/interfaces/MetadataFromMethod.md)

## Properties

### deprecated?

> `optional` **deprecated?**: `boolean`

Whether the operation is deprecated.

***

### description?

> `optional` **description?**: `string`

A long description of the operation. CommonMark syntax can be used.

***

### externalDocs?

> `optional` **externalDocs?**: `object`

Additional external documentation of the operation.

#### description?

> `optional` **description?**: `string`

#### url

> **url**: `string`

***

### operationId?

> `optional` **operationId?**: `string`

The unique identifier of the operation. It replaces the generated one.

***

### propertyKey

> **propertyKey**: `string` \| `symbol`

#### Inherited from

[`MetadataFromMethod`](../../common/interfaces/MetadataFromMethod.md).[`propertyKey`](../../common/interfaces/MetadataFromMethod.md#propertykey)

***

### summary?

> `optional` **summary?**: `string`

A short summary of the operation.

***

### target

> **target**: [`ClassType`](../../common/type-aliases/ClassType.md)

#### Inherited from

[`MetadataFromMethod`](../../common/interfaces/MetadataFromMethod.md).[`target`](../../common/interfaces/MetadataFromMethod.md#target)

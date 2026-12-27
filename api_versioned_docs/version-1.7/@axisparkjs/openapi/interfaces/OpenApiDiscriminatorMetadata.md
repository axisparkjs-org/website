# Interface: OpenApiDiscriminatorMetadata

The discriminator of a `oneOf` / `anyOf` composition: the property that tells which schema a value uses.

## Properties

### mapping?

> `optional` **mapping?**: `Record`\<`string`, `string` \| [`ClassType`](../../common/type-aliases/ClassType.md)\>

The schema of each value of the property: a class, or a reference.

***

### propertyName

> **propertyName**: `string`

The name of the property.

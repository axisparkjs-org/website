# Interface: GraphQLFieldMetadata

The metadata stored by `@Query()`, `@Mutation()`, `@Subscription()` and `@ResolveField()` on a method and in the list of its class.

## Extends

- [`MetadataFromMethod`](../../common/interfaces/MetadataFromMethod.md)

## Properties

### kind

> **kind**: [`GraphQLFieldKind`](../type-aliases/GraphQLFieldKind.md)

The kind of the field. The parent type of the root fields is read from the schema, and the one of the other fields from `@GraphQLResolver()`.

***

### name

> **name**: `string`

The name of the field.

***

### propertyKey

> **propertyKey**: `string` \| `symbol`

#### Inherited from

[`MetadataFromMethod`](../../common/interfaces/MetadataFromMethod.md).[`propertyKey`](../../common/interfaces/MetadataFromMethod.md#propertykey)

***

### target

> **target**: [`ClassType`](../../common/type-aliases/ClassType.md)

#### Inherited from

[`MetadataFromMethod`](../../common/interfaces/MetadataFromMethod.md).[`target`](../../common/interfaces/MetadataFromMethod.md#target)

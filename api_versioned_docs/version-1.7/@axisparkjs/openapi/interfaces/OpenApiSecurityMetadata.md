# Interface: OpenApiSecurityMetadata

The security requirements declared with `@OpenApiSecurity()` on a controller or a route.

## Extends

- [`MetadataFromClassOrMethod`](../../common/type-aliases/MetadataFromClassOrMethod.md)

## Properties

### propertyKey?

> `optional` **propertyKey?**: `string` \| `symbol`

#### Inherited from

[`OpenApiOperationMetadata`](OpenApiOperationMetadata.md).[`propertyKey`](OpenApiOperationMetadata.md#propertykey)

***

### requirements

> **requirements**: [`OpenApiSecurityRequirement`](../type-aliases/OpenApiSecurityRequirement.md)[]

The security requirements of the operation. An empty list documents the operation as public.

***

### target

> **target**: [`ClassType`](../../common/type-aliases/ClassType.md)

#### Inherited from

[`OpenApiOperationMetadata`](OpenApiOperationMetadata.md).[`target`](OpenApiOperationMetadata.md#target)

# Class: OpenApiTypeInference

Infers the OpenAPI types that are not declared: the values and type of enums, the schema of the return type of a route, and the schema
classes that a class inherits from. It reads only the metadata of each class, never the one inherited from a parent class.

## Constructors

### Constructor

> **new OpenApiTypeInference**(): `OpenApiTypeInference`

#### Returns

`OpenApiTypeInference`

## Methods

### allProperties()

> **allProperties**(`schema`): [`OpenApiPropertyMetadata`](../type-aliases/OpenApiPropertyMetadata.md)[]

Returns the properties of a class and of every parent class. A property redeclared by a subclass replaces the inherited one.

#### Parameters

##### schema

[`ClassType`](../../common/type-aliases/ClassType.md)

The class.

#### Returns

[`OpenApiPropertyMetadata`](../type-aliases/OpenApiPropertyMetadata.md)[]

The metadata of the properties, the inherited ones first.

***

### enumType()

> **enumType**(`values`): `"string"` \| `"number"` \| `"integer"`

Returns the type of the values of an enum.

#### Parameters

##### values

readonly (`string` \| `number`)[]

The values of the enum.

#### Returns

`"string"` \| `"number"` \| `"integer"`

`integer` or `number` when every value is a number, `string` otherwise.

***

### enumValues()

> **enumValues**(`values`): (`string` \| `number`)[]

Returns the values of an enum. For a TypeScript enum, the reverse mappings of its numeric members are ignored.

#### Parameters

##### values

[`OpenApiEnumValues`](../type-aliases/OpenApiEnumValues.md)

A list of values or a TypeScript enum.

#### Returns

(`string` \| `number`)[]

The values of the enum.

***

### isSchema()

> **isSchema**(`type`): `boolean`

Returns whether a class is documented: it has `@OpenApiSchema()` or `@OpenApiProperty()`, its own or inherited.

#### Parameters

##### type

[`ClassType`](../../common/type-aliases/ClassType.md)

The class.

#### Returns

`boolean`

`true` for a schema class.

***

### ownProperties()

> **ownProperties**(`schema`): [`OpenApiPropertyMetadata`](../type-aliases/OpenApiPropertyMetadata.md)[]

Returns the properties declared on a class, not on one of its parents.

#### Parameters

##### schema

[`ClassType`](../../common/type-aliases/ClassType.md)

The class.

#### Returns

[`OpenApiPropertyMetadata`](../type-aliases/OpenApiPropertyMetadata.md)[]

The metadata of the properties.

***

### ownSchemaMetadata()

> **ownSchemaMetadata**(`schema`): [`OpenApiSchemaMetadata`](../type-aliases/OpenApiSchemaMetadata.md) \| `undefined`

Returns the `@OpenApiSchema()` metadata declared on a class, not on one of its parents.

#### Parameters

##### schema

[`ClassType`](../../common/type-aliases/ClassType.md)

The class.

#### Returns

[`OpenApiSchemaMetadata`](../type-aliases/OpenApiSchemaMetadata.md) \| `undefined`

The metadata, or `undefined`.

***

### parentSchema()

> **parentSchema**(`schema`): [`ClassType`](../../common/type-aliases/ClassType.md) \| `undefined`

Returns the schema class that a class extends, if its direct parent class is a schema class.

#### Parameters

##### schema

[`ClassType`](../../common/type-aliases/ClassType.md)

The class.

#### Returns

[`ClassType`](../../common/type-aliases/ClassType.md) \| `undefined`

The parent schema class, or `undefined`.

***

### returnType()

> **returnType**(`target`, `propertyKey`): [`ClassType`](../../common/type-aliases/ClassType.md) \| [`OpenApiPrimitiveType`](../type-aliases/OpenApiPrimitiveType.md) \| `undefined`

Returns the type of the value that a method returns, from its `design:returntype` metadata. TypeScript only emits it for methods with
an explicit return type, and it emits `Promise` for asynchronous methods, which is not documented.

#### Parameters

##### target

[`ClassType`](../../common/type-aliases/ClassType.md)

The class of the method.

##### propertyKey

`string` \| `symbol`

The name of the method.

#### Returns

[`ClassType`](../../common/type-aliases/ClassType.md) \| [`OpenApiPrimitiveType`](../type-aliases/OpenApiPrimitiveType.md) \| `undefined`

The primitive type, the schema class, or `undefined` when the type cannot be documented.

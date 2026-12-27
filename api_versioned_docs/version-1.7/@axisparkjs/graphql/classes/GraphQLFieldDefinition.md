# Class: GraphQLFieldDefinition

A class representing the definition of a field of the schema resolved by a handler.

## Constructors

### Constructor

> **new GraphQLFieldDefinition**(`target`, `propertyKey`, `parentType`, `fieldName`, `kind`, `handler`): `GraphQLFieldDefinition`

#### Parameters

##### target

[`ClassType`](../../common/type-aliases/ClassType.md)

The class of the handler.

##### propertyKey

`string` \| `symbol`

The method of the handler.

##### parentType

`string`

The type of the field, such as `Query` or `User`.

##### fieldName

`string`

The name of the field, such as `user` or `posts`.

##### kind

[`GraphQLFieldKind`](../type-aliases/GraphQLFieldKind.md)

The kind of the field.

##### handler

[`GraphQLFieldHandler`](../type-aliases/GraphQLFieldHandler.md)

The function that runs the field through the execution engine.

#### Returns

`GraphQLFieldDefinition`

## Properties

### fieldName

> `readonly` **fieldName**: `string`

The name of the field, such as `user` or `posts`.

***

### handler

> `readonly` **handler**: [`GraphQLFieldHandler`](../type-aliases/GraphQLFieldHandler.md)

The function that runs the field through the execution engine.

***

### kind

> `readonly` **kind**: [`GraphQLFieldKind`](../type-aliases/GraphQLFieldKind.md)

The kind of the field.

***

### parentType

> `readonly` **parentType**: `string`

The type of the field, such as `Query` or `User`.

***

### propertyKey

> `readonly` **propertyKey**: `string` \| `symbol`

The method of the handler.

***

### target

> `readonly` **target**: [`ClassType`](../../common/type-aliases/ClassType.md)

The class of the handler.

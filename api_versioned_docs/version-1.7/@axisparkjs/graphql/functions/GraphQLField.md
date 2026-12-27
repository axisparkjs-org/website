# Function: GraphQLField()

> **GraphQLField**(`kind`, `name?`): `MethodDecorator`

A method decorator that binds a method to a field of the schema. `@Query()`, `@Mutation()`, `@Subscription()` and `@ResolveField()` use it.

## Parameters

### kind

[`GraphQLFieldKind`](../type-aliases/GraphQLFieldKind.md)

The kind of the field.

### name?

`string`

The name of the field. Defaults to the method name.

## Returns

`MethodDecorator`

A method decorator.

# Function: ResolveField()

> **ResolveField**(`name?`): `MethodDecorator`

A method decorator that resolves a field of the object type of its `@GraphQLResolver(type)` class, such as `User.posts`. Only the decorated fields of a type run through the engine; the other fields use the default resolver of `graphql-js`.

## Parameters

### name?

`string`

The name of the field. Defaults to the method name.

## Returns

`MethodDecorator`

A method decorator.

# Function: GraphQLResolver()

> **GraphQLResolver**(`type?`): `ClassDecorator`

A class decorator that marks a class as a resolver of the fields of the schema. The class is resolved through the dependency injection
container.

## Parameters

### type?

`string`

The object type of the `@ResolveField()` methods of the class, such as `User`. Only required when the class has them.

## Returns

`ClassDecorator`

A class decorator.

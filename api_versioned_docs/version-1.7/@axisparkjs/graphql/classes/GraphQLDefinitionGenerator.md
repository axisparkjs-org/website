# Class: GraphQLDefinitionGenerator

A generator for creating the GraphQL field definitions of the classes decorated with `@GraphQLResolver()`, checked against the schema.

## Constructors

### Constructor

> **new GraphQLDefinitionGenerator**(`graphqlEngine`, `logger`): `GraphQLDefinitionGenerator`

#### Parameters

##### graphqlEngine

[`GraphQLEngine`](GraphQLEngine.md)

##### logger

`Logger`

#### Returns

`GraphQLDefinitionGenerator`

## Methods

### generate()

> **generate**(`schema`): `Promise`\<[`GraphQLFieldDefinition`](GraphQLFieldDefinition.md)[]\>

Generates the field definitions from the metadata of the scanned classes. The root fields of the schema without a handler are logged
with a warning: they resolve to `null`.

#### Parameters

##### schema

`GraphQLSchema`

The schema of the application.

#### Returns

`Promise`\<[`GraphQLFieldDefinition`](GraphQLFieldDefinition.md)[]\>

The definitions of the fields resolved by the handlers.

#### Throws

GraphQLDefinitionError when a type or a field does not exist in the schema, two methods resolve the same field, a class with
`@ResolveField()` has no type in `@GraphQLResolver()`, or the schema has no subscription type for a `@Subscription()`.

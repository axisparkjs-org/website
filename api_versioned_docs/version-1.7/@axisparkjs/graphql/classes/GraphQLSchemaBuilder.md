# Class: GraphQLSchemaBuilder

Sets the resolvers of the decorated fields on the schema. Queries, mutations and the other fields get a `resolve` function, and
subscriptions a `subscribe` function with an identity `resolve`. Only the decorated fields run through the engine: the other fields keep
the default resolver of `graphql-js`.

## Constructors

### Constructor

> **new GraphQLSchemaBuilder**(): `GraphQLSchemaBuilder`

#### Returns

`GraphQLSchemaBuilder`

## Methods

### build()

> **build**(`schema`, `definitions`): `GraphQLSchema`

Sets the resolvers of the definitions on the fields of the schema.

#### Parameters

##### schema

`GraphQLSchema`

The schema loaded from the SDL. It is modified.

##### definitions

[`GraphQLFieldDefinition`](GraphQLFieldDefinition.md)[]

The definitions of the decorated fields.

#### Returns

`GraphQLSchema`

The executable schema.

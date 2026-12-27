# Class: GraphQLMaxDepthRule

A validation rule that rejects the operations whose selections are deeper than a maximum, with the code `BAD_USER_INPUT`. The fields of
the introspection (`__schema`, `__type`) are not counted, so the tools can still introspect the schema.

## Constructors

### Constructor

> **new GraphQLMaxDepthRule**(`maxDepth`): `GraphQLMaxDepthRule`

#### Parameters

##### maxDepth

`number`

The maximum depth: `{ user { posts { title } } }` has a depth of 3.

#### Returns

`GraphQLMaxDepthRule`

## Properties

### maxDepth

> `readonly` **maxDepth**: `number`

The maximum depth: `{ user { posts { title } } }` has a depth of 3.

## Accessors

### rule

#### Get Signature

> **get** **rule**(): `ValidationRule`

The validation rule of `graphql-js`.

##### Returns

`ValidationRule`

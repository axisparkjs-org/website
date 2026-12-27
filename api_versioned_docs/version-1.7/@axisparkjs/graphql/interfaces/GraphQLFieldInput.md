# Interface: GraphQLFieldInput

The input of a [GraphQLFieldHandler](../type-aliases/GraphQLFieldHandler.md): the arguments of a resolver of `graphql-js`.

## Properties

### args

> **args**: `Record`\<`string`, `unknown`\>

The arguments of the field.

***

### info

> **info**: `GraphQLResolveInfo`

The information of the field.

***

### operation

> **operation**: [`GraphQLOperationState`](GraphQLOperationState.md)

The state of the operation, which is the context value of `graphql-js`.

***

### parent

> **parent**: `unknown`

The parent value of the field.

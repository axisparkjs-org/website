# Interface: GraphQLOperation

The operation that executes a field.

## Properties

### document

> **document**: `DocumentNode`

The document of the operation, with its fragments.

***

### name

> **name**: `string` \| `undefined`

The name of the operation, if it has one.

***

### type

> **type**: `"query"` \| `"mutation"` \| `"subscription"`

The type of the operation.

***

### variables

> **variables**: `Record`\<`string`, `unknown`\>

The variables of the operation.

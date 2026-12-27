# Interface: GraphQLRequestErrorOptions

Options of a [GraphQLRequestError](../classes/GraphQLRequestError.md).

## Properties

### cause?

> `optional` **cause?**: `unknown`

The error that caused this one. It is not sent to the client.

***

### extensions?

> `optional` **extensions?**: `Record`\<`string`, `unknown`\>

Extensions added to the error in the response, next to its `code`.

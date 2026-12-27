# Interface: GraphQLTimeoutOptions

Options for configuring the timeouts of the GraphQL fields.

## Properties

### message?

> `optional` **message?**: `string` \| ((`time`) => `string`)

The message of the `TIMEOUT` error. By default, it is `Request timed out after <time>ms`.

***

### time?

> `optional` **time?**: `number`

The default timeout in milliseconds. Defaults to 5000.

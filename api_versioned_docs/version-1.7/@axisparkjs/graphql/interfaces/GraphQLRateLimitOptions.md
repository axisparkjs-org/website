# Interface: GraphQLRateLimitOptions

Options for configuring the rate limits of the GraphQL root fields.

## Properties

### by?

> `optional` **by?**: [`GraphQLRateLimitBy`](../type-aliases/GraphQLRateLimitBy.md)

How the clients are identified. Defaults to `'address'`.

***

### limit?

> `optional` **limit?**: `number`

The maximum number of executions allowed in the window, per client and root field. Defaults to 100.

***

### message?

> `optional` **message?**: `string` \| ((`retryAfterMs`) => `string`)

The message of the `RATE_LIMITED` error. The function receives the milliseconds until the client can try again.

***

### store?

> `optional` **store?**: `StoreFactory`\<`"rate-limit"`\>

The provider of the store that counts the executions, called when the plugin starts. Defaults to `MemoryStore()`.

***

### ttl?

> `optional` **ttl?**: `number`

The sliding time window in milliseconds. Defaults to 60000.

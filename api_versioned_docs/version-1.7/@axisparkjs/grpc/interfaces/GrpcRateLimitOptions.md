# Interface: GrpcRateLimitOptions

Options for configuring the rate limits of the gRPC calls.

## Properties

### by?

> `optional` **by?**: [`GrpcRateLimitBy`](../type-aliases/GrpcRateLimitBy.md)

How the clients are identified. Defaults to `'address'`.

***

### limit?

> `optional` **limit?**: `number`

The maximum number of calls allowed in the window, per client and method. Defaults to 100.

***

### message?

> `optional` **message?**: `string` \| ((`retryAfterMs`) => `string`)

The details of the `RESOURCE_EXHAUSTED` status. The function receives the milliseconds until the client can call again.

***

### store?

> `optional` **store?**: `StoreFactory`\<`"rate-limit"`\>

The provider of the store that counts the calls, called when the plugin starts. Defaults to `MemoryStore()`.

***

### ttl?

> `optional` **ttl?**: `number`

The sliding time window in milliseconds. Defaults to 60000.

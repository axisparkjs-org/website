# Interface: GrpcCacheOptions

Options for configuring the cache of the gRPC calls.

## Properties

### store?

> `optional` **store?**: `StoreFactory`\<`"cache"`\>

The provider of the store of the cached responses, called when the plugin starts. Defaults to `MemoryStore()`.

***

### ttl?

> `optional` **ttl?**: `number`

The default time to live of the cached responses, in milliseconds.

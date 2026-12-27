# Interface: GraphQLCacheOptions

Options for configuring the cache of the GraphQL queries.

## Properties

### store?

> `optional` **store?**: `StoreFactory`\<`"cache"`\>

The provider of the store of the cached results, called when the plugin starts. Defaults to `MemoryStore()`.

***

### ttl?

> `optional` **ttl?**: `number`

The default time to live of the cached results, in milliseconds.

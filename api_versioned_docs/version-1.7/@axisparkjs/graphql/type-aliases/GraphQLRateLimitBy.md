# Type Alias: GraphQLRateLimitBy

> **GraphQLRateLimitBy** = `"address"` \| ((`context`) => `string` \| `Promise`\<`string`\>)

How the rate limits identify the clients: by `'address'` (the remote address of the request) or with a function.

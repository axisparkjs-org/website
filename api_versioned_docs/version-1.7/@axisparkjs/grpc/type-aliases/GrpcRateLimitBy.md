# Type Alias: GrpcRateLimitBy

> **GrpcRateLimitBy** = `"address"` \| `"peer"` \| `` `metadata:${string}` `` \| ((`context`) => `string` \| `Promise`\<`string`\>)

How the rate limits identify the clients of the gRPC calls: by `'address'` (the IP address of the peer, falling back to the peer), by
`'peer'`, by the value of a metadata key (`'metadata:x-api-key'`), or with a function.

# Type Alias: GrpcMetadataInit

> **GrpcMetadataInit** = `Metadata` \| `Record`\<`string`, `string` \| `Buffer` \| (`string` \| `Buffer`)[]\>

The metadata of a response or of its trailers: a `Metadata` of `@grpc/grpc-js`, or an object whose keys are the metadata keys. The
values of the keys that end with `-bin` are binary.

# Type Alias: GrpcCall

> **GrpcCall** = `ServerUnaryCall`\<`unknown`, `unknown`\> \| `ServerReadableStream`\<`unknown`, `unknown`\> \| `ServerWritableStream`\<`unknown`, `unknown`\> \| `ServerDuplexStream`\<`unknown`, `unknown`\>

The call object of `@grpc/grpc-js` of any kind of method: unary, client streaming (readable), server streaming (writable) or
bidirectional streaming (duplex).

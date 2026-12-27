# Interface: GrpcResultOptions

Options of a successful gRPC result.

## Properties

### metadata?

> `optional` **metadata?**: [`GrpcMetadataInit`](../type-aliases/GrpcMetadataInit.md)

The metadata of the response, sent before the first message.

***

### trailers?

> `optional` **trailers?**: [`GrpcMetadataInit`](../type-aliases/GrpcMetadataInit.md)

The trailers, sent with the status at the end of the call.

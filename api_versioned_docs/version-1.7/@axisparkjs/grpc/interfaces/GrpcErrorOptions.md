# Interface: GrpcErrorOptions

Options of a [GrpcError](../classes/GrpcError.md).

## Properties

### cause?

> `optional` **cause?**: `unknown`

The error that caused this one. It is not sent to the client.

***

### metadata?

> `optional` **metadata?**: `Record`\<`string`, `string`\>

Metadata sent to the client in the trailers of the status, such as `{ 'retry-after-ms': '750' }`.

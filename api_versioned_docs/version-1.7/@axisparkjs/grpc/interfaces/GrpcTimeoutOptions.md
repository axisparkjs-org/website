# Interface: GrpcTimeoutOptions

Options for configuring the timeouts of the gRPC calls.

## Properties

### message?

> `optional` **message?**: `string` \| ((`time`) => `string`)

The details of the `DEADLINE_EXCEEDED` status. By default, it is `Request timed out after <time>ms`.

***

### time?

> `optional` **time?**: `number`

The default timeout in milliseconds. Defaults to 5000.

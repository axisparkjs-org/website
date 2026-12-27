# Interface: GrpcPluginOptions

Options for configuring the gRPC plugin.

## Extends

- [`PluginOptions`](../../core/interfaces/PluginOptions.md)

## Properties

### cacheOptions?

> `optional` **cacheOptions?**: [`GrpcCacheOptions`](GrpcCacheOptions.md)

The cache of the methods with `@Cache()`. Only unary methods are cached.

***

### channelOptions?

> `optional` **channelOptions?**: `ChannelOptions`

The channel options of the `Server` of `@grpc/grpc-js`.

***

### credentials?

> `optional` **credentials?**: [`GrpcCredentialsOptions`](../type-aliases/GrpcCredentialsOptions.md)

The credentials of the server. Defaults to `{ type: 'insecure' }`.

***

### health?

> `optional` **health?**: `boolean`

Whether to serve the `grpc.health.v1.Health` service with the health checks of the application. Defaults to true.

***

### loaderOptions?

> `optional` **loaderOptions?**: `Options`

The options of `@grpc/proto-loader`. Defaults to `{ keepCase: false, longs: String, enums: String, defaults: true, oneofs: true }`.

***

### maskErrors?

> `optional` **maskErrors?**: `boolean`

Whether the details of the unknown errors are replaced by `Internal server error`. Defaults to true.

***

### maxReceiveMessageLength?

> `optional` **maxReceiveMessageLength?**: `number`

The maximum size of a received message in bytes. Defaults to 4 MiB, the default of `@grpc/grpc-js`.

***

### maxSendMessageLength?

> `optional` **maxSendMessageLength?**: `number`

The maximum size of a sent message in bytes. Unlimited by default.

***

### plugin

> **plugin**: [`PluginType`](../../core/interfaces/PluginType.md)

#### Inherited from

[`PluginOptions`](../../core/interfaces/PluginOptions.md).[`plugin`](../../core/interfaces/PluginOptions.md#plugin)

***

### protos

> **protos**: [`GrpcProtoFile`](GrpcProtoFile.md)[]

The proto files that define the services. They are the contract: the kind of every method is read from them.

***

### rateLimit?

> `optional` **rateLimit?**: `boolean`

Whether to apply rate limits to the gRPC calls. Defaults to false.

***

### rateLimitOptions?

> `optional` **rateLimitOptions?**: [`GrpcRateLimitOptions`](GrpcRateLimitOptions.md)

The default rate limits and their store.

***

### reflection?

> `optional` **reflection?**: `boolean`

Whether to serve the server reflection services. It requires the `@grpc/reflection` package. Defaults to false.

***

### shutdownTimeout?

> `optional` **shutdownTimeout?**: `number`

The milliseconds the server waits for the calls in progress when it stops, before cancelling them. Defaults to 5000.

***

### timeout?

> `optional` **timeout?**: `boolean`

Whether every method has a default timeout. Defaults to false. `@Timeout()` works even when it is disabled.

***

### timeoutOptions?

> `optional` **timeoutOptions?**: [`GrpcTimeoutOptions`](GrpcTimeoutOptions.md)

Options for configuring the timeouts.

***

### url?

> `optional` **url?**: `string`

The address where the server listens. Defaults to `0.0.0.0:50051`.

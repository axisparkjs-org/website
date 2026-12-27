# Class: GrpcServer

The gRPC server of the plugin, on `@grpc/grpc-js`. It registers a handler of the kind given by the protos for every method definition,
listens on the configured address and stops gracefully.

## Constructors

### Constructor

> **new GrpcServer**(): `GrpcServer`

#### Returns

`GrpcServer`

## Accessors

### instance

#### Get Signature

> **get** **instance**(): `Server` \| `undefined`

The server of `@grpc/grpc-js`, once created.

##### Returns

`Server` \| `undefined`

## Methods

### bind()

> **bind**(`url`, `credentials`): `Promise`\<`number`\>

Binds the server to an address and starts serving the calls.

#### Parameters

##### url

`string`

The address, such as `0.0.0.0:50051`. The port `0` binds a free port.

##### credentials

`ServerCredentials`

The credentials of the server, created with `createCredentials()`.

#### Returns

`Promise`\<`number`\>

The bound port.

***

### create()

> **create**(`definitions`, `options`): `Server`

Creates the server and adds the services of the definitions.

#### Parameters

##### definitions

[`GrpcDefinitions`](../interfaces/GrpcDefinitions.md)

The definitions of the protos and the implemented methods.

##### options

`Pick`\<[`GrpcPluginOptions`](../interfaces/GrpcPluginOptions.md), `"channelOptions"` \| `"maxReceiveMessageLength"` \| `"maxSendMessageLength"`\>

The options of the plugin.

#### Returns

`Server`

The server of `@grpc/grpc-js`.

***

### createCredentials()

> **createCredentials**(`credentials`, `basePath`): `ServerCredentials`

Creates the credentials of the server, reading the files of the certificates.

#### Parameters

##### credentials

[`GrpcCredentialsOptions`](../type-aliases/GrpcCredentialsOptions.md)

The credentials options of the plugin.

##### basePath

`string`

The base path of the application, which the paths of the certificates are resolved against.

#### Returns

`ServerCredentials`

The credentials of `@grpc/grpc-js`.

***

### shutdown()

> **shutdown**(`timeout?`): `Promise`\<`void`\>

Stops the server: it waits for the calls in progress, and cancels them when they do not finish in time.

#### Parameters

##### timeout?

`number` = `DEFAULT_SHUTDOWN_TIMEOUT`

The milliseconds to wait for the calls in progress. Defaults to 5000.

#### Returns

`Promise`\<`void`\>

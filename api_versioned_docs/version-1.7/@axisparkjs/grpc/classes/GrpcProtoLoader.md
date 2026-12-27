# Class: GrpcProtoLoader

Loads the proto files of the gRPC plugin with `@grpc/proto-loader`.

## Constructors

### Constructor

> **new GrpcProtoLoader**(): `GrpcProtoLoader`

#### Returns

`GrpcProtoLoader`

## Methods

### load()

> **load**(`protos`, `basePath`, `options?`): `PackageDefinition`

Loads every proto file and merges their definitions.

#### Parameters

##### protos

[`GrpcProtoFile`](../interfaces/GrpcProtoFile.md)[]

The proto files.

##### basePath

`string`

The base path of the application, which the relative paths are resolved against.

##### options?

`Options`

The options of `@grpc/proto-loader`, which replace the default options.

#### Returns

`PackageDefinition`

The definitions of every proto.

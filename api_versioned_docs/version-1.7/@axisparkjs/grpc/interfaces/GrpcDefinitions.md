# Interface: GrpcDefinitions

The gRPC definitions of the application: the package definition loaded from the protos and the methods implemented by the handlers.

## Properties

### methods

> **methods**: [`GrpcMethodDefinition`](../classes/GrpcMethodDefinition.md)[]

The methods implemented by the classes decorated with `@GrpcService()`.

***

### packageDefinition

> **packageDefinition**: `PackageDefinition`

The definitions of the protos, as loaded by `@grpc/proto-loader`.

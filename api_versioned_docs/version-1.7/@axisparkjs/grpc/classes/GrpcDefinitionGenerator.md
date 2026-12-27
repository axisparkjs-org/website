# Class: GrpcDefinitionGenerator

A generator for creating the gRPC method definitions of the classes decorated with `@GrpcService()`, checked against the protos.

## Implements

- [`Generator`](../../common/interfaces/Generator.md)\<[`GrpcDefinitions`](../interfaces/GrpcDefinitions.md)\>

## Constructors

### Constructor

> **new GrpcDefinitionGenerator**(`grpcEngine`, `scopedContainerManager`, `logger`): `GrpcDefinitionGenerator`

#### Parameters

##### grpcEngine

[`GrpcEngine`](GrpcEngine.md)

##### scopedContainerManager

[`ScopedContainerManager`](../../di/classes/ScopedContainerManager.md)

##### logger

`Logger`

#### Returns

`GrpcDefinitionGenerator`

## Methods

### generate()

> **generate**(`packageDefinition`): `Promise`\<[`GrpcDefinitions`](../interfaces/GrpcDefinitions.md)\>

Generates the method definitions from the metadata of the scanned classes. The methods of the protos without a handler are logged
with a warning: `@grpc/grpc-js` answers them with `UNIMPLEMENTED`.

#### Parameters

##### packageDefinition

`PackageDefinition`

The definitions loaded from the protos.

#### Returns

`Promise`\<[`GrpcDefinitions`](../interfaces/GrpcDefinitions.md)\>

The package definition and the implemented methods.

#### Throws

GrpcDefinitionError when a service or a method does not exist in the protos, two handlers implement the same method, or a
handler injects `@GrpcRequest()` in a client streaming method or `@GrpcStream()` in a method without a request stream.

#### Implementation of

[`Generator`](../../common/interfaces/Generator.md).[`generate`](../../common/interfaces/Generator.md#generate)

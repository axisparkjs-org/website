# Class: GrpcReflectionLoader

Loads the optional `@grpc/reflection` package, which serves the `grpc.reflection.v1` and `grpc.reflection.v1alpha` services.

## Constructors

### Constructor

> **new GrpcReflectionLoader**(): `GrpcReflectionLoader`

#### Returns

`GrpcReflectionLoader`

## Methods

### addToServer()

> **addToServer**(`server`, `packageDefinition`): `Promise`\<`void`\>

Adds the reflection services of the package definition to the server.

#### Parameters

##### server

`Server`

The server of `@grpc/grpc-js`.

##### packageDefinition

`PackageDefinition`

The definitions of the protos described by the reflection services.

#### Returns

`Promise`\<`void`\>

#### Throws

Error when `@grpc/reflection` is not installed.

***

### import()

> `protected` **import**(): `Promise`\<\{ `ReflectionService`: new (`definition`) => `ReflectionServiceLike`; \}\>

Imports `@grpc/reflection`.

#### Returns

`Promise`\<\{ `ReflectionService`: new (`definition`) => `ReflectionServiceLike`; \}\>

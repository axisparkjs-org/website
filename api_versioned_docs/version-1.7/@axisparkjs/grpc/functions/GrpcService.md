# Function: GrpcService()

> **GrpcService**(`name`): `ClassDecorator`

A class decorator that implements a service of the protos with the methods decorated with `@GrpcMethod()`. The class is resolved
through the dependency injection container. Several classes can implement the same service, as long as their methods do not overlap.

## Parameters

### name

`string`

The fully qualified name of the service, with its package, such as `users.v1.UserService`.

## Returns

`ClassDecorator`

A class decorator.

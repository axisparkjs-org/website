# Function: GrpcMethod()

> **GrpcMethod**(`name?`): `MethodDecorator`

A method decorator that implements a method of the service of its `@GrpcService()` class. The kind of the method (unary, server
streaming, client streaming or bidirectional streaming) is read from the protos.

## Parameters

### name?

`string`

The name of the method in the protos. Defaults to the PascalCase of the method name: `getUser` implements `GetUser`.

## Returns

`MethodDecorator`

A method decorator.

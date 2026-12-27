# Function: GrpcMetadata()

> **GrpcMetadata**(`key?`): `ParameterDecorator`

A parameter decorator for injecting the metadata of the request. Without a key, it injects every key (in lower case) with its value, or
the list of its values when it has several; with a key, the first value of the key, or `undefined`.

## Parameters

### key?

`string`

The metadata key, such as `x-tenant`.

## Returns

`ParameterDecorator`

A parameter decorator.

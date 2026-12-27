# Function: GrpcStream()

> **GrpcStream**(): `ParameterDecorator`

A parameter decorator for injecting the incoming messages of a client streaming or bidirectional streaming method, as an `AsyncIterable`.
Leaving the loop before the end of the stream does not close the call.

## Returns

`ParameterDecorator`

A parameter decorator.

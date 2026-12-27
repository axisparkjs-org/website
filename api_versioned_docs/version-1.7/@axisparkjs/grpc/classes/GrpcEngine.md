# Class: GrpcEngine

A class for running gRPC calls through the execution engine.

## Implements

- [`Executable`](../../common/interfaces/Executable.md)

## Constructors

### Constructor

> **new GrpcEngine**(`executionEngine`): `GrpcEngine`

#### Parameters

##### executionEngine

[`ExecutionEngine`](../../engine/classes/ExecutionEngine.md)

#### Returns

`GrpcEngine`

## Methods

### execute()

> **execute**(`context`): `Promise`\<`void`\>

Executes the gRPC call of the provided context.

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The gRPC context for execution.

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`Executable`](../../common/interfaces/Executable.md).[`execute`](../../common/interfaces/Executable.md#execute)

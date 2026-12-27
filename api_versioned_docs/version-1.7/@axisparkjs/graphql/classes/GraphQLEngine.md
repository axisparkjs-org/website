# Class: GraphQLEngine

A class for running the GraphQL fields through the execution engine.

## Implements

- [`Executable`](../../common/interfaces/Executable.md)

## Constructors

### Constructor

> **new GraphQLEngine**(`executionEngine`): `GraphQLEngine`

#### Parameters

##### executionEngine

[`ExecutionEngine`](../../engine/classes/ExecutionEngine.md)

#### Returns

`GraphQLEngine`

## Methods

### execute()

> **execute**(`context`): `Promise`\<`void`\>

Executes the field of the provided context.

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

The GraphQL context for execution.

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`Executable`](../../common/interfaces/Executable.md).[`execute`](../../common/interfaces/Executable.md#execute)

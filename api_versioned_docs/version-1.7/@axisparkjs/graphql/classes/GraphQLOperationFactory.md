# Class: GraphQLOperationFactory

Creates the state of the GraphQL operations: one scoped container per operation, shared by every field of the operation.

## Constructors

### Constructor

> **new GraphQLOperationFactory**(`scopedContainerManager`): `GraphQLOperationFactory`

#### Parameters

##### scopedContainerManager

[`ScopedContainerManager`](../../di/classes/ScopedContainerManager.md)

#### Returns

`GraphQLOperationFactory`

## Methods

### create()

> **create**(`request`, `signal`, `cancel?`): [`GraphQLOperationState`](../interfaces/GraphQLOperationState.md)

Creates the state of an operation.

#### Parameters

##### request

[`GraphQLOperationRequest`](../interfaces/GraphQLOperationRequest.md)

The request that carries the operation.

##### signal

`AbortSignal`

The signal of the operation.

##### cancel?

(`reason?`) => `void`

Aborts the signal of the operation, for the subscriptions.

#### Returns

[`GraphQLOperationState`](../interfaces/GraphQLOperationState.md)

The state of the operation, used as the context value of `graphql-js`.

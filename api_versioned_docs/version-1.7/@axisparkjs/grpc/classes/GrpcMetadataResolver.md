# Class: GrpcMetadataResolver

An interface for resolving parameter values based on the execution context.

## Implements

- [`ParameterResolver`](../../engine/interfaces/ParameterResolver.md)\<`MetadataValue` \| `Record`\<`string`, `MetadataValue` \| `MetadataValue`[]\> \| `undefined`\>

## Constructors

### Constructor

> **new GrpcMetadataResolver**(): `GrpcMetadataResolver`

#### Returns

`GrpcMetadataResolver`

## Methods

### resolve()

> **resolve**(`context`, `parameter`): `MetadataValue` \| `Record`\<`string`, MetadataValue \| MetadataValue\[\]\>

Resolves the value of a parameter based on the provided execution context and parameter definition.

#### Parameters

##### context

[`GrpcContext`](../interfaces/GrpcContext.md)

The execution context containing relevant information for parameter resolution.

##### parameter

[`ParameterDefinition`](../../engine/classes/ParameterDefinition.md)

The parameter definition that provides metadata and context for resolution.

#### Returns

`MetadataValue` \| `Record`\<`string`, MetadataValue \| MetadataValue\[\]\>

The resolved value of the parameter.

#### Implementation of

[`ParameterResolver`](../../engine/interfaces/ParameterResolver.md).[`resolve`](../../engine/interfaces/ParameterResolver.md#resolve)

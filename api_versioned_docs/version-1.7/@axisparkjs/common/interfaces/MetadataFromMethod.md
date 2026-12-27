# Interface: MetadataFromMethod

An interface representing metadata that comes from a method.

## Extends

- [`MetadataFromClass`](MetadataFromClass.md)

## Extended by

- [`MetadataFromParameter`](MetadataFromParameter.md)
- [`StepMethodMetadataBase`](../../engine/interfaces/StepMethodMetadataBase.md)
- [`GraphQLFieldMetadata`](../../graphql/interfaces/GraphQLFieldMetadata.md)
- [`GrpcMethodMetadata`](../../grpc/interfaces/GrpcMethodMetadata.md)
- [`HttpCodeMetadata`](../../http/interfaces/HttpCodeMetadata.md)
- [`RouteMetadata`](../../http/interfaces/RouteMetadata.md)
- [`McpPromptMetadata`](../../mcp/interfaces/McpPromptMetadata.md)
- [`McpResourceMetadata`](../../mcp/interfaces/McpResourceMetadata.md)
- [`McpToolMetadata`](../../mcp/interfaces/McpToolMetadata.md)
- [`OpenApiOperationMetadata`](../../openapi/interfaces/OpenApiOperationMetadata.md)
- [`JobMetadataBase`](../../schedule/interfaces/JobMetadataBase.md)
- [`WebSocketEventMetadata`](../../websocket/interfaces/WebSocketEventMetadata.md)

## Properties

### propertyKey

> **propertyKey**: `string` \| `symbol`

***

### target

> **target**: [`ClassType`](../type-aliases/ClassType.md)

#### Inherited from

[`MetadataFromClass`](MetadataFromClass.md).[`target`](MetadataFromClass.md#target)

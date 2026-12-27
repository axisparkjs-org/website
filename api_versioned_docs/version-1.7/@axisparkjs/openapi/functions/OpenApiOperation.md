# Function: OpenApiOperation()

> **OpenApiOperation**(`metadata`): `MethodDecorator`

Describes the operation of a route: its summary, description, operation id, external documentation and whether it is deprecated.

## Parameters

### metadata

`Omit`\<[`OpenApiOperationMetadata`](../interfaces/OpenApiOperationMetadata.md), `"target"` \| `"propertyKey"`\>

The description of the operation.

## Returns

`MethodDecorator`

A method decorator.

## Example

```ts
@Get(':id')
@OpenApiOperation({ summary: 'Find a todo', description: 'Returns a todo by id' })
find(@Path('id') id: string) {}
```

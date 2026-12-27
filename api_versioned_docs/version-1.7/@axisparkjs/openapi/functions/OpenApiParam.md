# Function: OpenApiParam()

> **OpenApiParam**(`options`): `MethodDecorator`

Describes a path parameter of a route. A parameter of the signature with the same name is completed; otherwise, the parameter is added.

## Parameters

### options

[`OpenApiParameterOptions`](../type-aliases/OpenApiParameterOptions.md)

The name, description, example and schema of the parameter.

## Returns

`MethodDecorator`

A method decorator.

## Example

```ts
@Get(':id')
@OpenApiParam({ name: 'id', description: 'Todo id', format: 'uuid' })
find(@Path('id') id: string) {}
```

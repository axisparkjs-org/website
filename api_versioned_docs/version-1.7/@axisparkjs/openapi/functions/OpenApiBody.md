# Function: OpenApiBody()

> **OpenApiBody**(`options?`): `MethodDecorator`

Describes the request body of a route: its schema, description, media types and examples. Without `type`, the schema is the one of the
`@Body()` parameter.

## Parameters

### options?

[`OpenApiBodyOptions`](../type-aliases/OpenApiBodyOptions.md) = `{}`

The description of the request body.

## Returns

`MethodDecorator`

A method decorator.

## Example

```ts
@Post()
@OpenApiBody({ type: Todo, description: 'The todo to create', examples: { simple: { value: { task: 'Write the docs' } } } })
create(@Body() todo: Todo) {}
```

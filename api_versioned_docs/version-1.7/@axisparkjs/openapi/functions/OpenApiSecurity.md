# Function: OpenApiSecurity()

> **OpenApiSecurity**(`requirements`): `ClassDecorator` & `MethodDecorator`

Sets the security requirements of the operations of a controller or a route, instead of the `defaultSecurity` of the plugin that the
routes protected with `@Secured()` get. The requirements of a method replace the requirements of its class.
`@OpenApiSecurity([])` documents the operation as public, for routes where the authentication is optional.

## Parameters

### requirements

[`OpenApiSecurityRequirement`](../type-aliases/OpenApiSecurityRequirement.md)[]

The security requirements, which reference the schemes of the `securitySchemes` option.

## Returns

`ClassDecorator` & `MethodDecorator`

A decorator usable on a class or a method.

## Example

```ts
@Controller('/reports')
@Secured({ policies: [SignedInPolicy] })
export class ReportsController {
    @Get('/export')
    @OpenApiSecurity([{ apiKey: [] }])
    export() {}
}
```

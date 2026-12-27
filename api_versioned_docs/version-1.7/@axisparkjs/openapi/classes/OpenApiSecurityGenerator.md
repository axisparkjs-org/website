# Class: OpenApiSecurityGenerator

Generates the security schemes of the OpenAPI document and the security requirements of its operations. A route is secured when it, or its
controller, has the `@Secured()` metadata of `@axisparkjs/security`, read from `MetadataKeys.SECURED` so this package does not depend on it.

## Constructors

### Constructor

> **new OpenApiSecurityGenerator**(`options`): `OpenApiSecurityGenerator`

#### Parameters

##### options

[`OpenApiPluginOptions`](../interfaces/OpenApiPluginOptions.md)

#### Returns

`OpenApiSecurityGenerator`

## Methods

### generate()

> **generate**(`route`): [`OpenApiOperationSecurity`](../interfaces/OpenApiOperationSecurity.md)

Returns the security of the operation of a route.

#### Parameters

##### route

[`RouteDefinition`](../../http/classes/RouteDefinition.md)

The route to document.

#### Returns

[`OpenApiOperationSecurity`](../interfaces/OpenApiOperationSecurity.md)

The security requirements and the security responses of the operation.

***

### generateSchemes()

> **generateSchemes**(): `Record`\<`string`, [`OpenApiSecurityScheme`](../type-aliases/OpenApiSecurityScheme.md)\> \| `undefined`

Returns the security schemes configured in the plugin options.

#### Returns

`Record`\<`string`, [`OpenApiSecurityScheme`](../type-aliases/OpenApiSecurityScheme.md)\> \| `undefined`

The `components.securitySchemes` of the document, or `undefined` when no scheme is configured.

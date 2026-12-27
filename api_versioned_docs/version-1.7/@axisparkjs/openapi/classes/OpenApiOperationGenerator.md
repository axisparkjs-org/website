# Class: OpenApiOperationGenerator

Applies the operation decorators to the operations of the OpenAPI document: `@OpenApiOperation()`, `@OpenApiTags()`, `@OpenApiExclude()`,
the parameter decorators (`@OpenApiParam()`, `@OpenApiQuery()`, `@OpenApiHeader()`, `@OpenApiCookie()`) and `@OpenApiBody()`.

## Constructors

### Constructor

> **new OpenApiOperationGenerator**(`options`): `OpenApiOperationGenerator`

#### Parameters

##### options

[`OpenApiPluginOptions`](../interfaces/OpenApiPluginOptions.md)

#### Returns

`OpenApiOperationGenerator`

## Methods

### describe()

> **describe**(`route`, `operationId`, `summary`): [`OpenApiOperationDescription`](../interfaces/OpenApiOperationDescription.md)

Returns the description of the operation of a route.

#### Parameters

##### route

[`RouteDefinition`](../../http/classes/RouteDefinition.md)

The route.

##### operationId

`string`

The generated operation id, used when `@OpenApiOperation()` does not set one.

##### summary

`string`

The generated summary, used when `@OpenApiOperation()` does not set one and the `defaultSummary` option is enabled.

#### Returns

[`OpenApiOperationDescription`](../interfaces/OpenApiOperationDescription.md)

The description of the operation.

***

### generateExamples()

> **generateExamples**(`examples?`): `Record`\<`string`, [`OpenApiExample`](../interfaces/OpenApiExample.md)\> \| `undefined`

Returns the named examples of a media type, parameter or body.

#### Parameters

##### examples?

`Record`\<`string`, [`OpenApiExample`](../interfaces/OpenApiExample.md)\>

The named examples.

#### Returns

`Record`\<`string`, [`OpenApiExample`](../interfaces/OpenApiExample.md)\> \| `undefined`

The OpenAPI Example Objects, or `undefined` without examples.

***

### generateParameters()

> **generateParameters**(`route`, `inferred`, `schemaFactory`): `any`[] \| `undefined`

Completes the parameters inferred from the signature of a route with the parameter decorators, and adds the parameters that are not in it.

#### Parameters

##### route

[`RouteDefinition`](../../http/classes/RouteDefinition.md)

The route.

##### inferred

`any`[] \| `undefined`

The parameters inferred from the signature.

##### schemaFactory

[`OpenApiSchemaFactory`](../type-aliases/OpenApiSchemaFactory.md)

Generates the schema of the parameters that set a `type`.

#### Returns

`any`[] \| `undefined`

The parameters of the operation.

***

### generateRequestBody()

> **generateRequestBody**(`route`, `inferred`, `schemaFactory`): `any`

Applies `@OpenApiBody()` to the request body of a route.

#### Parameters

##### route

[`RouteDefinition`](../../http/classes/RouteDefinition.md)

The route.

##### inferred

`any`

The request body inferred from the `@Body()` parameter.

##### schemaFactory

[`OpenApiSchemaFactory`](../type-aliases/OpenApiSchemaFactory.md)

Generates the schema of the body when it sets a `type`.

#### Returns

`any`

The request body of the operation.

***

### isExcluded()

> **isExcluded**(`route`): `boolean`

Returns whether a route is hidden from the document with `@OpenApiExclude()`, on the route or on its controller.

#### Parameters

##### route

[`RouteDefinition`](../../http/classes/RouteDefinition.md)

The route.

#### Returns

`boolean`

`true` when the route must not be documented.

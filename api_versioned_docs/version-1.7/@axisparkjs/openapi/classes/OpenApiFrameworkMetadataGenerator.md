# Class: OpenApiFrameworkMetadataGenerator

Documents the metadata of other packages that changes how a route is called or what it answers: the status code of `@HttpCode()`, the
`429` of the rate limits, the `408` of the timeouts, the `Vary` header of `@CacheVary()`, the `multipart/form-data` bodies of the uploaded
files and the versions of the routes. The metadata is read from `MetadataKeys` and the options of the HTTP plugin.

## Constructors

### Constructor

> **new OpenApiFrameworkMetadataGenerator**(`options`, `httpOptions?`): `OpenApiFrameworkMetadataGenerator`

#### Parameters

##### options

[`OpenApiPluginOptions`](../interfaces/OpenApiPluginOptions.md)

##### httpOptions?

[`HttpPluginOptions`](../../http/interfaces/HttpPluginOptions.md)

#### Returns

`OpenApiFrameworkMetadataGenerator`

## Methods

### generateMultipartRequestBody()

> **generateMultipartRequestBody**(`parameters`, `bodySchema?`): `object` \| `undefined`

Generates the `multipart/form-data` request body of a route that receives uploaded files.

#### Parameters

##### parameters

readonly [`ParameterDefinition`](../../engine/classes/ParameterDefinition.md)[]

The parameters of the route.

##### bodySchema?

`object`

The schema of the `@Body()` parameter, whose properties are the other fields of the form, if there is one.

#### Returns

`object` \| `undefined`

The request body, or `undefined` when the route does not receive files.

***

### generatePaths()

> **generatePaths**(`route`, `path`): [`OpenApiVersionedPath`](../interfaces/OpenApiVersionedPath.md)[]

Returns the paths of the OpenAPI document for a route, one per version when the version is in the URI.

#### Parameters

##### route

[`RouteDefinition`](../../http/classes/RouteDefinition.md)

The route to document.

##### path

`string`

The path of the route in the OpenAPI format.

#### Returns

[`OpenApiVersionedPath`](../interfaces/OpenApiVersionedPath.md)[]

The paths of the route.

***

### generateResponses()

> **generateResponses**(`route`, `declared`): `Record`\<`string`, `any`\> \| `undefined`

Adds the responses implied by the framework metadata to the declared responses of a route. A generated response is never added when
a response with the same status code is declared.

#### Parameters

##### route

[`RouteDefinition`](../../http/classes/RouteDefinition.md)

The route to document.

##### declared

`Record`\<`string`, `any`\> \| `undefined`

The responses declared with `@OpenApiResponse()`.

#### Returns

`Record`\<`string`, `any`\> \| `undefined`

The responses of the operation.

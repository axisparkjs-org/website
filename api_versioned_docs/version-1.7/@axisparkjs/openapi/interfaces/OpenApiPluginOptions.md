# Interface: OpenApiPluginOptions

Interface representing the options for configuring the OpenAPI plugin.

## Extends

- [`PluginOptions`](../../core/interfaces/PluginOptions.md)

## Properties

### defaultSecurity?

> `optional` **defaultSecurity?**: [`OpenApiSecurityRequirement`](../type-aliases/OpenApiSecurityRequirement.md)[]

The security requirements of the routes protected with `@Secured()` that do not set their own with `@OpenApiSecurity()`.
By default, any of the schemes of `securitySchemes`.

***

### defaultSummary?

> `optional` **defaultSummary?**: `boolean`

If true, the operations without a summary of `@OpenApiOperation()` get a generated one: `<METHOD> <path> <Class>.<method>`. If false,
they have no summary. Defaults to `true`.

***

### defaultTags?

> `optional` **defaultTags?**: `boolean`

If true, the operations without `@OpenApiTags()` are tagged with the name of their controller without the `Controller` suffix.
Defaults to `true`.

***

### docsUrl?

> `optional` **docsUrl?**: `string`

Url path for the OpenAPI documentation.

***

### enabled?

> `optional` **enabled?**: `boolean`

If false, the plugin does not generate the document and serves no route, for example in production. Defaults to `true`.

***

### exposeJson?

> `optional` **exposeJson?**: `boolean`

If true, the OpenAPI plugin will expose the JSON document as a REST endpoint.

***

### exposeYaml?

> `optional` **exposeYaml?**: `boolean`

If true, the OpenAPI plugin will expose the YAML document as a REST endpoint.

***

### frameworkResponses?

> `optional` **frameworkResponses?**: `boolean`

If true, the document includes what the metadata of the framework implies: the success response of `@HttpCode()`, the `429` response
of the rate limited routes, the `408` response of the routes with a timeout, the `Vary` header of `@CacheVary()`, the
`multipart/form-data` request bodies of the routes with uploaded files and the versions of the routes. A response declared with
`@OpenApiResponse()` is never replaced. Defaults to `true`.

***

### globalPrefix?

> `optional` **globalPrefix?**: `boolean`

If true, the OpenAPI plugin will use the global prefix for the documentation routes. If false, it will not use the global prefix.

***

### info

> **info**: `object`

Information about the API.

#### contact?

> `optional` **contact?**: `object`

##### contact.email?

> `optional` **email?**: `string`

##### contact.name?

> `optional` **name?**: `string`

##### contact.url?

> `optional` **url?**: `string`

#### description?

> `optional` **description?**: `string`

#### externalDocs?

> `optional` **externalDocs?**: `object`

##### externalDocs.description?

> `optional` **description?**: `string`

##### externalDocs.url

> **url**: `string`

#### license?

> `optional` **license?**: `object`

##### license.identifier?

> `optional` **identifier?**: `string`

##### license.name

> **name**: `string`

##### license.url?

> `optional` **url?**: `string`

#### servers?

> `optional` **servers?**: `object`[]

#### summary?

> `optional` **summary?**: `string`

#### tags?

> `optional` **tags?**: `object`[]

#### termsOfService?

> `optional` **termsOfService?**: `string`

#### title

> **title**: `string`

#### version

> **version**: `string`

***

### inheritance?

> `optional` **inheritance?**: `"allOf"` \| `"flatten"`

How a schema class that extends another schema class is documented. `allOf`: with `allOf`, a `$ref` to the schema of the parent class
and its own properties. `flatten`: with every property, its own and the inherited ones. Defaults to `allOf`.

***

### jsonDocumentUrl?

> `optional` **jsonDocumentUrl?**: `string`

Url path for the OpenAPI JSON document.

***

### outputFile?

> `optional` **outputFile?**: `string` \| \{ `json?`: `string`; `yaml?`: `string`; \}

Writes the document to files when the plugin is registered, for example only in development: a path (`.yaml` or `.yml` for YAML,
JSON otherwise) or one path per format. The paths are relative to the current working directory.

***

### plugin

> **plugin**: [`PluginType`](../../core/interfaces/PluginType.md)

#### Inherited from

[`PluginOptions`](../../core/interfaces/PluginOptions.md).[`plugin`](../../core/interfaces/PluginOptions.md#plugin)

***

### secured?

> `optional` **secured?**: (`context`) => `boolean` \| `Promise`\<`boolean`\>

Allows a request to the documentation routes (the documents and the UI). A request that is not allowed gets a `401` response.
By default, every request is allowed.

#### Parameters

##### context

`Pick`\<[`HttpContext`](../../http/interfaces/HttpContext.md), `"request"` \| `"response"` \| `"session"`\>

#### Returns

`boolean` \| `Promise`\<`boolean`\>

***

### securedResponses?

> `optional` **securedResponses?**: `boolean`

If true, the routes protected with `@Secured()` document the `401` and `403` responses, unless they declare them with `@OpenApiResponse()`.
Defaults to `true`.

***

### securitySchemes?

> `optional` **securitySchemes?**: `Record`\<`string`, [`OpenApiSecurityScheme`](../type-aliases/OpenApiSecurityScheme.md)\>

The security schemes of the API, written to `components.securitySchemes`. The keys are the names that the security requirements reference.

***

### transformDocument?

> `optional` **transformDocument?**: (`document`) => `Record`\<`string`, `any`\>

Changes the generated document before it is served or written: add vendor extensions or paths, sort, etc. It receives the document
as an object and returns the document to use.

#### Parameters

##### document

`Record`\<`string`, `any`\>

#### Returns

`Record`\<`string`, `any`\>

***

### ui?

> `optional` **ui?**: `false` \| [`OpenApiUi`](../type-aliases/OpenApiUi.md)

The tool of the documentation page: `swagger` (Swagger UI), `scalar` or `redoc`. `false`, the default, serves no page.

***

### uiAssetsUrl?

> `optional` **uiAssetsUrl?**: `string`

The base URL of self-hosted assets of the tool, instead of the CDN. It must serve `swagger-ui.css` and `swagger-ui-bundle.js`
(Swagger UI), `standalone.js` (Scalar) or `redoc.standalone.js` (Redoc).

***

### uiOptions?

> `optional` **uiOptions?**: `Record`\<`string`, `unknown`\>

Options passed to the tool of the documentation page, for example `{ docExpansion: 'none' }` for Swagger UI.

***

### uiUrl?

> `optional` **uiUrl?**: `string`

Url path of the documentation page, after `docsUrl`. Defaults to `docs`.

***

### yamlDocumentUrl?

> `optional` **yamlDocumentUrl?**: `string`

Url path for the OpenAPI YAML document.

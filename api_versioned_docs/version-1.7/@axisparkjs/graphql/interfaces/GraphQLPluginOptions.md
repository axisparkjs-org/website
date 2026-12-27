# Interface: GraphQLPluginOptions

Options for configuring the GraphQL plugin.

## Extends

- [`PluginOptions`](../../core/interfaces/PluginOptions.md)

## Properties

### cacheOptions?

> `optional` **cacheOptions?**: [`GraphQLCacheOptions`](GraphQLCacheOptions.md)

The cache of the fields with `@Cache()`. Only queries are cached by default.

***

### graphiql?

> `optional` **graphiql?**: `boolean`

Whether `GET <path>` with `Accept: text/html` serves a GraphiQL page, loaded from a CDN. Defaults to false.

***

### introspection?

> `optional` **introspection?**: `boolean`

Whether the schema can be introspected. Defaults to true.

***

### maskErrors?

> `optional` **maskErrors?**: `boolean`

Whether the message of the unknown errors is replaced by `Internal server error`. Defaults to true.

***

### maxDepth?

> `optional` **maxDepth?**: `number`

The maximum depth of the selections of an operation. Deeper documents are rejected with `BAD_USER_INPUT`. Unlimited by default.

***

### path?

> `optional` **path?**: `string`

The path of the endpoint. When it is mounted on the HTTP plugin server, the base path of the HTTP plugin is prepended. Defaults to `/graphql`.

***

### plugin

> **plugin**: [`PluginType`](../../core/interfaces/PluginType.md)

#### Inherited from

[`PluginOptions`](../../core/interfaces/PluginOptions.md).[`plugin`](../../core/interfaces/PluginOptions.md#plugin)

***

### port?

> `optional` **port?**: `number`

The port of the standalone server, used when `useHttpPluginServer` is false. Defaults to 4000.

***

### rateLimit?

> `optional` **rateLimit?**: `boolean`

Whether to apply rate limits to the root fields. Defaults to false.

***

### rateLimitOptions?

> `optional` **rateLimitOptions?**: [`GraphQLRateLimitOptions`](GraphQLRateLimitOptions.md)

The default rate limits and their store.

***

### schema

> **schema**: `string` \| `string`[]

The schema in SDL, or the paths or globs of the files of the schema, relative to the base path of the application. A string without
whitespace is a path or a glob; the files are concatenated in the order of their sorted paths.

***

### subscriptions?

> `optional` **subscriptions?**: `false` \| [`GraphQLSubscriptionOptions`](GraphQLSubscriptionOptions.md)

The subscriptions over WebSocket, served when the schema has a subscription type. `false` disables them.

***

### timeout?

> `optional` **timeout?**: `boolean`

Whether every field has a default timeout. Defaults to false. `@Timeout()` works even when it is disabled.

***

### timeoutOptions?

> `optional` **timeoutOptions?**: [`GraphQLTimeoutOptions`](GraphQLTimeoutOptions.md)

Options for configuring the timeouts.

***

### trustProxy?

> `optional` **trustProxy?**: `TrustProxyOption`

The proxies trusted to resolve the address of a client from the `X-Forwarded-For` header, with the same values as the `trustProxy`
option of the HTTP plugin. Defaults to the `trustProxy` option of the HTTP plugin with `useHttpPluginServer`, and to `false` otherwise.

***

### useHttpPluginServer?

> `optional` **useHttpPluginServer?**: `boolean`

Whether to mount the endpoint on the HTTP plugin server instead of opening its own port. It requires the HTTP plugin. Defaults to false.

***

### validationRules?

> `optional` **validationRules?**: `ValidationRule`[]

Validation rules added to the rules of the GraphQL specification.

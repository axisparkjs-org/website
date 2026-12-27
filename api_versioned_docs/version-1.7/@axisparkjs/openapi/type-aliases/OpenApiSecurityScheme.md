# Type Alias: OpenApiSecurityScheme

> **OpenApiSecurityScheme** = \{ `description?`: `string`; `in`: `"query"` \| `"header"` \| `"cookie"`; `name`: `string`; `type`: `"apiKey"`; \} \| \{ `bearerFormat?`: `string`; `description?`: `string`; `scheme`: `string`; `type`: `"http"`; \} \| \{ `description?`: `string`; `type`: `"mutualTLS"`; \} \| \{ `description?`: `string`; `flows`: \{ `authorizationCode?`: [`OpenApiOAuthFlow`](../interfaces/OpenApiOAuthFlow.md); `clientCredentials?`: [`OpenApiOAuthFlow`](../interfaces/OpenApiOAuthFlow.md); `implicit?`: [`OpenApiOAuthFlow`](../interfaces/OpenApiOAuthFlow.md); `password?`: [`OpenApiOAuthFlow`](../interfaces/OpenApiOAuthFlow.md); \}; `type`: `"oauth2"`; \} \| \{ `description?`: `string`; `openIdConnectUrl`: `string`; `type`: `"openIdConnect"`; \}

An OpenAPI Security Scheme Object, written to `components.securitySchemes`.

## Example

```ts
const bearer: OpenApiSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' };
const apiKey: OpenApiSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-API-Key' };
```

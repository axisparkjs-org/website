# Type Alias: OpenApiSecurityRequirement

> **OpenApiSecurityRequirement** = `Record`\<`string`, `string`[]\>

An OpenAPI Security Requirement Object: the names of the security schemes, from `securitySchemes`, with the scopes that the operation
needs (an empty array for the schemes without scopes). Every scheme of one requirement must be satisfied; a list of requirements means
that any of them is enough.

## Example

```ts
const requirement: OpenApiSecurityRequirement = { oauth: ['read:reports'] };
```

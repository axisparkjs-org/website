# Type Alias: HttpInstrumentationContext

> **HttpInstrumentationContext** = `Pick`\<[`HttpContext`](../interfaces/HttpContext.md), `"request"` \| `"response"` \| `"session"`\> & `Partial`\<[`HttpContext`](../interfaces/HttpContext.md)\>

The context of an HTTP request given to the `HttpInstrumentation`. When `wrap` is called, only `request`, `response` and `session` are
set. `next` fills the rest, such as `route`, the target and the property key of the handler, before it runs the execution.

# Type Alias: GraphQLResponse

> **GraphQLResponse** = \{ `error?`: `undefined`; `value`: `unknown`; \} \| \{ `error`: `GraphQLError`; `value?`: `undefined`; \}

The outcome of the execution of a field: the value returned to `graphql-js`, or the error added to the `errors` of the response.

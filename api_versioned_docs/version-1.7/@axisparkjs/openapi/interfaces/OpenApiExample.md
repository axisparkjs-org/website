# Interface: OpenApiExample

A named example of a request body, a response or a parameter: an OpenAPI Example Object.

## Example

```ts
const examples: Record<string, OpenApiExample> = { done: { summary: 'A finished todo', value: { task: 'Write the docs', done: true } } };
```

## Properties

### description?

> `optional` **description?**: `string`

A long description of the example.

***

### externalValue?

> `optional` **externalValue?**: `string`

A URL that points to the value of the example, instead of `value`.

***

### summary?

> `optional` **summary?**: `string`

A short description of the example.

***

### value?

> `optional` **value?**: `unknown`

The value of the example.

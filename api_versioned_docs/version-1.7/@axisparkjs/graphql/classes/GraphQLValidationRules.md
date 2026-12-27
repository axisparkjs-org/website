# Class: GraphQLValidationRules

The validation rules of the GraphQL documents: the rules of the specification, the rule that disables the introspection, the maximum
depth, and the rules of the `validationRules` option.

## Constructors

### Constructor

> **new GraphQLValidationRules**(`options`): `GraphQLValidationRules`

#### Parameters

##### options

`Pick`\<[`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md), `"introspection"` \| `"maxDepth"` \| `"validationRules"`\>

The `introspection`, `maxDepth` and `validationRules` options of the plugin.

#### Returns

`GraphQLValidationRules`

## Properties

### rules

> `readonly` **rules**: readonly `ValidationRule`[]

The validation rules.

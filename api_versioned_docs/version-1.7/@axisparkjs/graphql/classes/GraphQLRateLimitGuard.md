# Class: GraphQLRateLimitGuard

Applies the rate limits of the GraphQL root fields (queries, mutations and subscriptions) and raises a `GraphQLRateLimitedError` when a
client exceeds them. The `@ResolveField()` methods are never limited, so a list of parents does not consume the limit.

## Constructors

### Constructor

> **new GraphQLRateLimitGuard**(`rateLimitGenerator`, `rateLimitProcessor`, `options`): `GraphQLRateLimitGuard`

#### Parameters

##### rateLimitGenerator

[`RateLimitGenerator`](../../engine/classes/RateLimitGenerator.md)

##### rateLimitProcessor

[`RateLimitProcessor`](../../engine/classes/RateLimitProcessor.md)

##### options

[`GraphQLPluginOptions`](../interfaces/GraphQLPluginOptions.md)

#### Returns

`GraphQLRateLimitGuard`

## Methods

### failedCheckRateLimit()

> **failedCheckRateLimit**(`context`): `Promise`\<`void`\>

#### Parameters

##### context

[`GraphQLContext`](../interfaces/GraphQLContext.md)

#### Returns

`Promise`\<`void`\>

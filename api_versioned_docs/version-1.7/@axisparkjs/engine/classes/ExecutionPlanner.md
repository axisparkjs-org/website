# Class: ExecutionPlanner

A class responsible for generating execution plans based on the provided execution context. It utilizes the `StepGenerator` to generate steps and the `TimeoutGenerator` to generate timeout definitions and the `CacheGenerator` to generate cache definitions. The generated execution plan includes before, after and catch steps, the handler (only its class and property key, so the cached plan keeps no reference to the context of the first request), as well as an optional timeout definition and an optional cache definition. The class also caches registered plans for efficient reuse, by transport, class identity and property key: a method executed by two transports gets a plan per transport, because the steps, the timeout and the cache depend on the transport, and two classes with the same name never share a plan.

## Constructors

### Constructor

> **new ExecutionPlanner**(`timeoutGenerator`, `stepGenerator`, `cacheGenerator`): `ExecutionPlanner`

#### Parameters

##### timeoutGenerator

[`TimeoutGenerator`](TimeoutGenerator.md)

##### stepGenerator

[`StepGenerator`](StepGenerator.md)

##### cacheGenerator

[`CacheGenerator`](CacheGenerator.md)

#### Returns

`ExecutionPlanner`

## Methods

### plan()

> **plan**(`context`): `Promise`\<[`ExecutionPlan`](../interfaces/ExecutionPlan.md)\>

Generates an execution plan for the provided execution context. The promise of the plan is cached by transport, class identity and
property key, so concurrent first executions of a handler share the same generation and the plan is generated exactly once per
handler and transport. When the generation fails, it is removed from
the cache, so the next execution generates the plan again.

#### Parameters

##### context

[`ExecutionContext`](../interfaces/ExecutionContext.md)

The execution context for which to generate a plan.

#### Returns

`Promise`\<[`ExecutionPlan`](../interfaces/ExecutionPlan.md)\>

A promise resolving to the generated execution plan.

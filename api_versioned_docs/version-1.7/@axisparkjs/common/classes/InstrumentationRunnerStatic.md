# Class: InstrumentationRunnerStatic

Runs a piece of work through the `wrap` method of an instrumentation hook, such as the `ExecutionInstrumentation` of the engine or the
`JobInstrumentation` of the scheduler. The hook receives a `next` function that runs the work, so it can run it inside its own context.

The runner keeps the result of the work and its error, so the code that runs the work never depends on the instrumentation:
- When the work fails, its error is thrown, also when the instrumentation does not propagate it.
- When the instrumentation does not call `next`, the work runs after it, without instrumentation.
- `next` runs the work only once: calling it again returns the same promise.
- When the hook fails, its error is thrown.

## Constructors

### Constructor

> **new InstrumentationRunnerStatic**(): `InstrumentationRunnerStatic`

#### Returns

`InstrumentationRunnerStatic`

## Methods

### run()

> **run**\<`T`\>(`wrap`, `work`): `Promise`\<`T`\>

Runs the work through the hook.

#### Type Parameters

##### T

`T`

#### Parameters

##### wrap

(`next`) => `Promise`\<`void`\>

Calls the `wrap` method of the hook with the `next` function.

##### work

() => `Promise`\<`T`\>

The work to run.

#### Returns

`Promise`\<`T`\>

The result of the work.

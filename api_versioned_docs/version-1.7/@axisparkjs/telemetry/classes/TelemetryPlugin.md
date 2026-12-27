# Class: TelemetryPlugin

A plugin that instruments the framework with OpenTelemetry: traces and metrics for the handlers of every transport (HTTP, WebSocket,
MCP), the scheduled jobs, the rate limits, the response cache, the stores instrumented with `StoreTelemetry.instrument()` and the health
checks, and the `trace_id` and `span_id` of the active span in the log entries.

It registers the instrumentation hooks of the framework when it is registered, and removes them when it stops. It uses the global
tracer and meter providers of the OpenTelemetry API, so it does not configure the SDK nor the exporters: the application does it with
the official packages (such as `@opentelemetry/sdk-node`) before the application is created. Without an SDK, the API is a no-op.

## Extends

- [`Plugin`](../../core/classes/Plugin.md)

## Constructors

### Constructor

> **new TelemetryPlugin**(`logger`, `injector`): `TelemetryPlugin`

#### Parameters

##### logger

[`Logger`](../../logger/classes/Logger.md)

##### injector

[`Injector`](../../di/classes/Injector.md)

#### Returns

`TelemetryPlugin`

#### Overrides

[`Plugin`](../../core/classes/Plugin.md).[`constructor`](../../core/classes/Plugin.md#constructor)

## Properties

### options?

> `protected` `optional` **options?**: [`TelemetryPluginOptions`](../interfaces/TelemetryPluginOptions.md)

#### Overrides

[`Plugin`](../../core/classes/Plugin.md).[`options`](../../core/classes/Plugin.md#options)

***

### state

> `protected` **state**: [`PluginLifecycle`](../../core/enumerations/PluginLifecycle.md)

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`state`](../../core/classes/Plugin.md#state)

***

### stateError?

> `protected` `optional` **stateError?**: `Error`

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`stateError`](../../core/classes/Plugin.md#stateerror)

***

### dependencies?

> `readonly` `static` `optional` **dependencies?**: ([`PluginType`](../../core/interfaces/PluginType.md)\<[`Plugin`](../../core/classes/Plugin.md)\> \| \{ `optional`: `boolean`; `plugin`: [`PluginType`](../../core/interfaces/PluginType.md); \})[]

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`dependencies`](../../core/classes/Plugin.md#dependencies)

## Methods

### getState()

> **getState**(): [`PluginLifecycle`](../../core/enumerations/PluginLifecycle.md)

Retrieves the current lifecycle state of the plugin.

#### Returns

[`PluginLifecycle`](../../core/enumerations/PluginLifecycle.md)

The current lifecycle state of the plugin.

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`getState`](../../core/classes/Plugin.md#getstate)

***

### getStateError()

> **getStateError**(): `Error` \| `undefined`

Retrieves the error state of the plugin, if any.

#### Returns

`Error` \| `undefined`

The error that caused the plugin to enter the error state, or `undefined` if no error occurred.

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`getStateError`](../../core/classes/Plugin.md#getstateerror)

***

### onRegister()

> **onRegister**(`context`, `options?`): `Promise`\<`void`\>

Lifecycle method called when the plugin is registered.

#### Parameters

##### context

[`AxiSparkContext`](../../core/classes/AxiSparkContext.md)

The AxiSparkContext to be passed to the plugin during registration.

##### options?

[`TelemetryPluginOptions`](../interfaces/TelemetryPluginOptions.md)

The options for the plugin.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`Plugin`](../../core/classes/Plugin.md).[`onRegister`](../../core/classes/Plugin.md#onregister)

***

### onStart()?

> `optional` **onStart**(): `void` \| `Promise`\<`void`\>

Lifecycle method called when the plugin is started.

#### Returns

`void` \| `Promise`\<`void`\>

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`onStart`](../../core/classes/Plugin.md#onstart)

***

### onStop()

> **onStop**(): `Promise`\<`void`\>

Lifecycle method called when the plugin is stopped.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`Plugin`](../../core/classes/Plugin.md).[`onStop`](../../core/classes/Plugin.md#onstop)

***

### setState()

> **setState**(`state`): `void`

Sets the lifecycle state of the plugin.

#### Parameters

##### state

[`PluginLifecycle`](../../core/enumerations/PluginLifecycle.md)

The new lifecycle state of the plugin.

#### Returns

`void`

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`setState`](../../core/classes/Plugin.md#setstate)

***

### setStateError()

> **setStateError**(`error`): `void`

Sets the error state of the plugin.

#### Parameters

##### error

`Error`

The error that caused the plugin to enter the error state.

#### Returns

`void`

#### Inherited from

[`Plugin`](../../core/classes/Plugin.md).[`setStateError`](../../core/classes/Plugin.md#setstateerror)

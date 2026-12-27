# Class: TelemetrySignals

The tracer and the meter of the `TelemetryPlugin`, given to every instrumentation, with the helpers they share. A signal is `undefined`
when it is disabled in the options of the plugin, so its instrumentation records nothing.

## Constructors

### Constructor

> **new TelemetrySignals**(`tracer`, `meter`, `ignore?`): `TelemetrySignals`

#### Parameters

##### tracer

`Tracer` \| `undefined`

##### meter

`Meter` \| `undefined`

##### ignore?

(`context`) => `boolean`

#### Returns

`TelemetrySignals`

## Properties

### meter

> `readonly` **meter**: `Meter` \| `undefined`

***

### tracer

> `readonly` **tracer**: `Tracer` \| `undefined`

## Methods

### ignores()

> **ignores**(`context`): `boolean`

Whether the handler of the context is excluded from the instrumentation by the `ignore` option. A failing `ignore` excludes nothing.

#### Parameters

##### context

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

The execution context, with the target and the property key of the handler.

#### Returns

`boolean`

***

### errorTypeOf()

> `static` **errorTypeOf**(`error`): `string`

The value of the `error.type` attribute of an error: the name of its class, or `_OTHER` when it is not an error.

#### Parameters

##### error

`unknown`

#### Returns

`string`

***

### handlerOf()

> `static` **handlerOf**(`context`): `string`

The value of the `axispark.handler` attribute: `Class.method`, with the class identified by `ClassIdentifier`, so two classes with the
same name are never mixed.

#### Parameters

##### context

`Pick`\<[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md), `"target"` \| `"propertyKey"`\>

#### Returns

`string`

***

### secondsSince()

> `static` **secondsSince**(`start`): `number`

The seconds elapsed since a `performance.now()` value.

#### Parameters

##### start

`number`

#### Returns

`number`

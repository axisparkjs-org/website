# Interface: TelemetryPluginOptions

The options of the `TelemetryPlugin`. The plugin does not configure the OpenTelemetry SDK nor the exporters: the application does it with
the official packages (such as `@opentelemetry/sdk-node` and the exporter it needs) before the application starts.

## Extends

- [`PluginOptions`](../../core/interfaces/PluginOptions.md)

## Properties

### healthMetrics?

> `optional` **healthMetrics?**: `boolean`

Reports the last result of each health check in the `axispark.health.status` gauge. Defaults to `true` when metrics are enabled.

***

### ignore?

> `optional` **ignore?**: (`context`) => `boolean`

Handlers excluded from the instrumentation, such as the health checks:
`ignore: (context) => context.target === HealthController`. Their executions, requests, rate limit rejections and cache requests are
not recorded.

#### Parameters

##### context

[`ExecutionContext`](../../engine/interfaces/ExecutionContext.md)

#### Returns

`boolean`

***

### logCorrelation?

> `optional` **logCorrelation?**: `boolean`

Adds `trace_id` and `span_id` to the metadata of the log entries. Defaults to `true` when traces are enabled.

***

### metrics?

> `optional` **metrics?**: `boolean`

Whether the metrics are recorded. Defaults to `true`.

***

### plugin

> **plugin**: [`PluginType`](../../core/interfaces/PluginType.md)

#### Inherited from

[`PluginOptions`](../../core/interfaces/PluginOptions.md).[`plugin`](../../core/interfaces/PluginOptions.md#plugin)

***

### serviceName?

> `optional` **serviceName?**: `string`

The name of the instrumentation scope of the tracer and the meter. Defaults to the name of the application.

***

### traces?

> `optional` **traces?**: `boolean`

Whether the spans are created. Defaults to `true`.

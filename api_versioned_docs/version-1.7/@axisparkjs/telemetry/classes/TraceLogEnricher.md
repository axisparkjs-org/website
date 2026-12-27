# Class: TraceLogEnricher

Adds the `trace_id` and the `span_id` of the active span to the metadata of the log entries, so the logs written during a request or a
job can be found from its trace. The `TelemetryPlugin` registers it with `Logger.registerEnricher()`.

## Constructors

### Constructor

> **new TraceLogEnricher**(): `TraceLogEnricher`

#### Returns

`TraceLogEnricher`

## Methods

### enrich()

> `readonly` **enrich**(): [`LogMetadata`](../../logger/type-aliases/LogMetadata.md) \| `undefined`

Returns the ids of the active span, or undefined when there is none or it is not valid (no SDK registered).

#### Returns

[`LogMetadata`](../../logger/type-aliases/LogMetadata.md) \| `undefined`

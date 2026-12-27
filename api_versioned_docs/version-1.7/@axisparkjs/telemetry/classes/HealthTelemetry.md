# Class: HealthTelemetry

Reports the last result of each health check in the `axispark.health.status` gauge: `1` when it is healthy and `0` otherwise. It reads
the results kept by the `HealthEngine`, so collecting the metrics never runs the checks: they are updated when the health is checked,
such as by the health endpoint or the probes of an orchestrator.

## Constructors

### Constructor

> **new HealthTelemetry**(`meter`, `healthEngine`): `HealthTelemetry`

#### Parameters

##### meter

`Meter`

##### healthEngine

[`HealthEngine`](../../core/classes/HealthEngine.md)

#### Returns

`HealthTelemetry`

## Methods

### stop()

> **stop**(): `void`

Stops reporting the results.

#### Returns

`void`

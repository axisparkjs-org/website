# Class: HealthEngine

A class for managing and checking the health of the application, its plugins and its health checks. It provides methods to check the health status of all registered plugins and health checks, and the overall application health. The health status is represented using the `HealthData` interface, which includes information about each component's health, such as its name, current status, timestamp, and optional details. The class uses the `PluginRegistry` to access all registered plugins and determine their health based on their lifecycle state, and runs the health checks decorated with `@HealthCheck` or registered by plugins.

Methods:
- `register(indicator, options)`: Registers a health indicator, typically from a plugin, so that it is run with every health check.
- `checkAll()`: Checks the health status of all registered plugins and health checks and returns an array of `HealthData` objects representing the health of each component, including the overall application health.
- `checkApp()`: Checks the overall health status of the application and returns a single `HealthData` object representing the application's health.

Concurrent health requests share the checks that are running, and the result of a check is reused for `cacheTtl` milliseconds (of the
check, or `healthChecks.cacheTtl` of the application), so frequent probes do not run the indicators every time.

The checks decorated with `@HealthCheck` are read from the `ClassRegistry` the first time the health is checked, when every file has been
scanned, and the list is reused by the next checks.

The `HealthEngine` class is designed to be used in applications that require monitoring and reporting of component health, providing a structured way to assess the state of the application, its plugins and its external dependencies.

## Constructors

### Constructor

> **new HealthEngine**(`config`, `plugins`, `container`): `HealthEngine`

#### Parameters

##### config

[`AxiSparkConfig`](../interfaces/AxiSparkConfig.md)

##### plugins

[`PluginRegistry`](PluginRegistry.md)

##### container

`Container`

#### Returns

`HealthEngine`

## Methods

### checkAll()

> **checkAll**(): `Promise`\<[`HealthData`](../interfaces/HealthData.md)[]\>

Checks the health status of all registered plugins and health checks and returns an array of `HealthData` objects representing the health of each component, including the overall application health. The health checks are run in parallel, each one with its timeout. The application is `Unhealthy` if any plugin or critical health check is unhealthy.

#### Returns

`Promise`\<[`HealthData`](../interfaces/HealthData.md)[]\>

A promise resolving to an array of `HealthData` objects representing the health status of each component, including the overall application health.

***

### checkApp()

> **checkApp**(): `Promise`\<[`HealthData`](../interfaces/HealthData.md)\>

Checks the health status of the application and returns a `HealthData` object representing the overall application health.

#### Returns

`Promise`\<[`HealthData`](../interfaces/HealthData.md)\>

A promise resolving to a `HealthData` object representing the overall application health.

***

### getLastResults()

> **getLastResults**(): [`HealthData`](../interfaces/HealthData.md)[]

Returns the last result of each health check (registered or decorated with `@HealthCheck`) that has run, without running them. It is
used by the metrics of the `TelemetryPlugin`, so collecting the metrics never runs the checks: the results are updated when the
health is checked, such as by the health endpoint or the probes of an orchestrator.

#### Returns

[`HealthData`](../interfaces/HealthData.md)[]

The last `HealthData` of each check that has run at least once, empty when the health has not been checked yet.

***

### register()

> **register**(`indicator`, `options?`): `void`

Registers a health indicator so that it is run every time the health of the application is checked. It is used by plugins to register the checks of their connections.

#### Parameters

##### indicator

[`HealthIndicator`](HealthIndicator.md)

The health indicator to register.

##### options?

[`HealthCheckOptions`](../interfaces/HealthCheckOptions.md)

The options of the health check.

#### Returns

`void`

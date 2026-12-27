# Class: GrpcHealthService

The `grpc.health.v1.Health` service of the gRPC health checking protocol, served by the `GrpcPlugin` when `health` is enabled. It does
not run through the execution engine.

- `Check` with an empty service answers with the health of the application, aggregated by the `HealthEngine` of `@axisparkjs/core`:
  `SERVING` when it is healthy, `NOT_SERVING` when it is unhealthy and `UNKNOWN` otherwise. A service of the application answers
  `SERVING`, and an unknown service is answered with the status `NOT_FOUND`.
- `Watch` sends the current status and every change, checked every 5 seconds while the call is open. An unknown service is
  `SERVICE_UNKNOWN`.

## Constructors

### Constructor

> **new GrpcHealthService**(`healthEngine`, `services`, `watchInterval?`): `GrpcHealthService`

#### Parameters

##### healthEngine

[`HealthEngine`](../../core/classes/HealthEngine.md)

The health engine of the application.

##### services

`string`[]

The fully qualified names of the services of the application.

##### watchInterval?

`number` = `DEFAULT_WATCH_INTERVAL`

The interval, in milliseconds, at which the `Watch` calls check the status.

#### Returns

`GrpcHealthService`

## Accessors

### definition

#### Get Signature

> **get** **definition**(): `ServiceDefinition`

The definition of the health service.

##### Returns

`ServiceDefinition`

***

### implementation

#### Get Signature

> **get** **implementation**(): `UntypedServiceImplementation`

The implementation of the health service for `server.addService()`.

##### Returns

`UntypedServiceImplementation`

## Methods

### statusOf()

> **statusOf**(`service`): `Promise`\<[`GrpcServingStatus`](../type-aliases/GrpcServingStatus.md) \| `undefined`\>

Resolves the serving status of a service.

#### Parameters

##### service

`string`

The fully qualified name of a service, or an empty string for the whole application.

#### Returns

`Promise`\<[`GrpcServingStatus`](../type-aliases/GrpcServingStatus.md) \| `undefined`\>

The serving status, or undefined when the service is unknown.

***

### stop()

> **stop**(): `void`

Ends the open `Watch` calls. The `GrpcPlugin` calls it when it stops.

#### Returns

`void`

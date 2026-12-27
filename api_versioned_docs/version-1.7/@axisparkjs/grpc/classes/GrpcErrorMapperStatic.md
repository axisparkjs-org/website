# Class: GrpcErrorMapperStatic

A static class that converts any error into a [GrpcError](GrpcError.md), so it can be sent to the client as a gRPC status:

- `GrpcError`: as it is.
- `PipeStepError`, such as the validation errors of `ValidateSchema()`: `INVALID_ARGUMENT`.
- `AuthenticationError` and `AuthorizationError` of `@axisparkjs/security`: `UNAUTHENTICATED` and `PERMISSION_DENIED`.
- `ExecutionTimeoutError`: `DEADLINE_EXCEEDED`.
- An error with a numeric HTTP `status` (400, 401, 403, 404, 409, 412, 429, 501 or 503): its gRPC equivalent.
- Any other error: `INTERNAL`, with the message `Internal server error` while `maskErrors` is enabled.

## Constructors

### Constructor

> **new GrpcErrorMapperStatic**(): `GrpcErrorMapperStatic`

#### Returns

`GrpcErrorMapperStatic`

## Methods

### configure()

> **configure**(`options`): `void`

Configures the mapper. The `GrpcPlugin` calls it when it is registered.

#### Parameters

##### options

Whether the message of the unknown errors is hidden from the clients. Defaults to true.

###### maskErrors?

`boolean`

#### Returns

`void`

***

### map()

> **map**(`error`): [`GrpcError`](GrpcError.md)

Converts an error into a gRPC error.

#### Parameters

##### error

`unknown`

The error to convert.

#### Returns

[`GrpcError`](GrpcError.md)

The gRPC error, which is the error itself when it already is one.

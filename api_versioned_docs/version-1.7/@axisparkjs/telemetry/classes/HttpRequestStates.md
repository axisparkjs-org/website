# Class: HttpRequestStates

Keeps the state of each HTTP request between the `HttpTelemetry`, which wraps the whole request, and the `ExecutionTelemetry`, which
wraps its execution, by the context of the request. The span is created by the execution instrumentation, when the route and the
handler are known and the `ignore` option can be checked, with the start time of the request, and it is ended by the HTTP
instrumentation, after the `500` that the `HttpEngine` answers when sending the response fails.

## Constructors

### Constructor

> **new HttpRequestStates**(): `HttpRequestStates`

#### Returns

`HttpRequestStates`

## Methods

### end()

> **end**(`context`): `void`

#### Parameters

##### context

`object`

#### Returns

`void`

***

### get()

> **get**(`context`): [`HttpRequestState`](../interfaces/HttpRequestState.md) \| `undefined`

#### Parameters

##### context

`object`

#### Returns

[`HttpRequestState`](../interfaces/HttpRequestState.md) \| `undefined`

***

### start()

> **start**(`context`): [`HttpRequestState`](../interfaces/HttpRequestState.md)

#### Parameters

##### context

`object`

#### Returns

[`HttpRequestState`](../interfaces/HttpRequestState.md)

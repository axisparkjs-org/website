# Class: HttpEngine

A class for handling HTTP engine operations.

## Implements

- [`Executable`](../../common/interfaces/Executable.md)

## Constructors

### Constructor

> **new HttpEngine**(`executionEngine`, `hostProcessor`, `versionProcessor`, `hostMatcher`, `versionMatcher`, `scopedContainerManager`, `logger`, `options`): `HttpEngine`

#### Parameters

##### executionEngine

[`ExecutionEngine`](../../engine/classes/ExecutionEngine.md)

##### hostProcessor

[`HostProcessor`](HostProcessor.md)

##### versionProcessor

[`VersionProcessor`](VersionProcessor.md)

##### hostMatcher

[`HostMatcher`](HostMatcher.md)

##### versionMatcher

[`VersionMatcher`](VersionMatcher.md)

##### scopedContainerManager

[`ScopedContainerManager`](../../di/classes/ScopedContainerManager.md)

##### logger

`Logger`

##### options

[`HttpPluginOptions`](../interfaces/HttpPluginOptions.md)

#### Returns

`HttpEngine`

## Methods

### execute()

> **execute**(`context`, `routes`): `Promise`\<`void`\>

Executes the HTTP engine with the provided context.

#### Parameters

##### context

`Pick`\<[`HttpContext`](../interfaces/HttpContext.md), `"request"` \| `"response"` \| `"session"`\>

The HTTP context for execution, created by the adapter for this request. It is completed in place with the rest of
the properties of the `HttpContext` instead of being copied.

##### routes

[`RouteDefinition`](RouteDefinition.md)[]

The routes to map which will be executed.
When the group has a single route that accepts every host (`*`) and has no versions (versioning disabled), the host and version
matching is skipped and `context.host` and `context.version` are `undefined`.
The errors that happen after the handler and the filters, while the response is sent (such as a stream that fails), are logged with the route instead of being thrown to the adapter. When the response has not started yet, it is answered with `500`.
When an `HttpInstrumentation` is registered, the whole request, from the host and version matching to the response, runs through
its `wrap` method.

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`Executable`](../../common/interfaces/Executable.md).[`execute`](../../common/interfaces/Executable.md#execute)

***

### registerInstrumentation()

> `static` **registerInstrumentation**(`instrumentation?`): `void`

Registers the hook that observes every HTTP request, such as the one of the `TelemetryPlugin`. Only one hook is registered: a new one
replaces the previous one. Passing undefined removes it. Without a hook, the requests run as usual.

#### Parameters

##### instrumentation?

[`HttpInstrumentation`](../interfaces/HttpInstrumentation.md)

The hook, or undefined to remove it.

#### Returns

`void`

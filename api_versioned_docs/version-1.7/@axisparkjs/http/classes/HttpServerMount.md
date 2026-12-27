# Class: HttpServerMount

Mounts an endpoint on a path of an existing HTTP server, such as the server of the `HttpPlugin` (Express or Fastify adapter), without
breaking its other routes.

Mounting an event takes the listeners the server has for it, removes them, and installs one listener that dispatches to the mounted
listener when the path of the request (without query string) is `path`, or to the previous listeners, in their original order,
otherwise. `unmount()` restores the previous listeners. Listeners added to the server after the mount receive every event.

```ts
const mount = new HttpServerMount(httpServer, '/graphql');
mount.mountRequest((req, res) => handler(req, res));
mount.mountUpgrade((req, socket, head) => wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req)));
// ...
mount.unmount();
```

## Constructors

### Constructor

> **new HttpServerMount**(`server`, `path`): `HttpServerMount`

#### Parameters

##### server

[`HttpServer`](../../common/type-aliases/HttpServer.md)

The HTTP server where the endpoint is mounted.

##### path

`string`

The path of the endpoint. It is normalized with `HttpServerMount.normalizePath()`.

#### Returns

`HttpServerMount`

## Properties

### path

> `readonly` **path**: `string`

The normalized path: leading slash, no trailing slashes, no repeated slashes.

## Methods

### mountRequest()

> **mountRequest**(`listener`): `void`

Serves the `request` events whose path (without query string) is `path`; every other request goes to the previous listeners.
Mounting again replaces the mounted listener.

#### Parameters

##### listener

[`HttpRequestListener`](../type-aliases/HttpRequestListener.md)

The listener of the requests to `path`.

#### Returns

`void`

***

### mountUpgrade()

> **mountUpgrade**(`listener`): `void`

Serves the `upgrade` events (WebSocket handshakes) whose path (without query string) is `path`. Upgrades for other paths go to the
previous `upgrade` listeners; when there are none, they are answered with `404 Not Found` and the socket is destroyed.
Mounting again replaces the mounted listener.

#### Parameters

##### listener

[`HttpUpgradeListener`](../type-aliases/HttpUpgradeListener.md)

The listener of the upgrades to `path`.

#### Returns

`void`

***

### unmount()

> **unmount**(): `void`

Removes the installed listeners and restores the previous ones in their original order. Idempotent.

#### Returns

`void`

***

### normalizePath()

> `static` **normalizePath**(`path`): `string`

Normalizes a path: it adds a leading slash, collapses repeated slashes and removes the trailing slashes.

#### Parameters

##### path

`string`

The path to normalize.

#### Returns

`string`

The normalized path, `/` for an empty path.

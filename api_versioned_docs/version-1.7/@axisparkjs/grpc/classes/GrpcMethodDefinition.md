# Class: GrpcMethodDefinition

A class representing the definition of a method of a gRPC service implemented by a handler.

## Constructors

### Constructor

> **new GrpcMethodDefinition**(`target`, `propertyKey`, `service`, `name`, `path`, `requestStream`, `responseStream`, `handler`): `GrpcMethodDefinition`

#### Parameters

##### target

[`ClassType`](../../common/type-aliases/ClassType.md)

The class of the handler.

##### propertyKey

`string` \| `symbol`

The method of the handler.

##### service

`string`

The fully qualified name of the service, such as `users.v1.UserService`.

##### name

`string`

The name of the method in the service, such as `GetUser`.

##### path

`string`

The path of the method, such as `/users.v1.UserService/GetUser`.

##### requestStream

`boolean`

Whether the client sends a stream of messages (client and bidirectional streaming).

##### responseStream

`boolean`

Whether the server sends a stream of messages (server and bidirectional streaming).

##### handler

[`GrpcHandler`](../type-aliases/GrpcHandler.md)

The function that runs the calls through the execution engine.

#### Returns

`GrpcMethodDefinition`

## Properties

### handler

> `readonly` **handler**: [`GrpcHandler`](../type-aliases/GrpcHandler.md)

The function that runs the calls through the execution engine.

***

### name

> `readonly` **name**: `string`

The name of the method in the service, such as `GetUser`.

***

### path

> `readonly` **path**: `string`

The path of the method, such as `/users.v1.UserService/GetUser`.

***

### propertyKey

> `readonly` **propertyKey**: `string` \| `symbol`

The method of the handler.

***

### requestStream

> `readonly` **requestStream**: `boolean`

Whether the client sends a stream of messages (client and bidirectional streaming).

***

### responseStream

> `readonly` **responseStream**: `boolean`

Whether the server sends a stream of messages (server and bidirectional streaming).

***

### service

> `readonly` **service**: `string`

The fully qualified name of the service, such as `users.v1.UserService`.

***

### target

> `readonly` **target**: [`ClassType`](../../common/type-aliases/ClassType.md)

The class of the handler.

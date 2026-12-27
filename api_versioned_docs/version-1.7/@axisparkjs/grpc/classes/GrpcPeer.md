# Class: GrpcPeer

The peer of a gRPC call, as returned by `call.getPeer()`: `ipv4:1.2.3.4:5678`, `ipv6:[::1]:5678` or `unix:/path`.

## Constructors

### Constructor

> **new GrpcPeer**(`value`): `GrpcPeer`

#### Parameters

##### value

`string`

The peer of the call.

#### Returns

`GrpcPeer`

## Properties

### value

> `readonly` **value**: `string`

The peer of the call.

## Accessors

### address

#### Get Signature

> **get** **address**(): `string` \| `undefined`

The IP address of the peer, without its port.

##### Returns

`string` \| `undefined`

The address, or undefined when the peer has no IP address.

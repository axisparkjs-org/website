# Class: GrpcMetadataBuilderStatic

A static class that creates the `Metadata` of `@grpc/grpc-js` from plain objects.

## Constructors

### Constructor

> **new GrpcMetadataBuilderStatic**(): `GrpcMetadataBuilderStatic`

#### Returns

`GrpcMetadataBuilderStatic`

## Methods

### build()

> **build**(`init`): `Metadata` \| `undefined`

Creates a metadata from an object, or returns the metadata given.

#### Parameters

##### init

[`GrpcMetadataInit`](../type-aliases/GrpcMetadataInit.md) \| `undefined`

The metadata or an object with its keys and values.

#### Returns

`Metadata` \| `undefined`

The metadata, or undefined without values.

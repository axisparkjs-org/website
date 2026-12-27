# Interface: GrpcProtoFile

A proto file loaded by the gRPC plugin.

## Properties

### file

> **file**: `string`

The path of the proto file, relative to the base path of the application.

***

### includeDirs?

> `optional` **includeDirs?**: `string`[]

The directories where the imports of the proto are searched, relative to the base path of the application.

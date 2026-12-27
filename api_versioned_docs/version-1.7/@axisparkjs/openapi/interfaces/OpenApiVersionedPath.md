# Interface: OpenApiVersionedPath

A path of the OpenAPI document generated for a route, with the parameter that selects its version.

## Properties

### path

> **path**: `string`

The path of the route, with the version of the URI already replaced.

***

### versionParameter?

> `optional` **versionParameter?**: [`OpenApiVersionParameter`](OpenApiVersionParameter.md)

The parameter that selects the version, or `undefined` when the route is not versioned or the version is in the path.

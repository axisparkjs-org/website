# Function: OpenApiResponse()

> **OpenApiResponse**(`metadata`): `MethodDecorator`

Decorator for adding OpenAPI response metadata to class methods.
Without `statusCode`, it only sets the schema of the default success response of the route: the status code of `@HttpCode()`, or the
default one of the HTTP method.

The responses of a method are inherited by the same method of a subclass, and the decorators of the subclass never change the metadata of the
parent class.

## Parameters

### metadata

[`DistributiveOmit`](../type-aliases/DistributiveOmit.md)\<[`OpenApiResponseMetadata`](../type-aliases/OpenApiResponseMetadata.md), `"target"` \| `"propertyKey"`\> \| `NonNullable`\<`number` \| `"default"` \| `undefined`\>

The metadata for the OpenAPI response.

## Returns

`MethodDecorator`

A method decorator.

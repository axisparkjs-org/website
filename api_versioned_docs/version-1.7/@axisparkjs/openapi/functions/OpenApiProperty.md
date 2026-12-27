# Function: OpenApiProperty()

> **OpenApiProperty**(`metadata?`): `PropertyDecorator`

Decorator for adding OpenAPI property metadata to class properties.
The properties of a parent class are inherited by its subclasses, and a subclass can redeclare one of them. The metadata of the parent class
is never changed by the decorators of its subclasses.
A property typed as `Date` is documented as a `string` with the `date-time` format, unless another format is given.

## Parameters

### metadata?

[`DistributiveOmit`](../type-aliases/DistributiveOmit.md)\<[`OpenApiPropertyMetadata`](../type-aliases/OpenApiPropertyMetadata.md), `"target"` \| `"propertyKey"`\>

The metadata for the OpenAPI property.

## Returns

`PropertyDecorator`

A property decorator.

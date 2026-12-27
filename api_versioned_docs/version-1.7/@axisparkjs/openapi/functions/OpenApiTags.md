# Function: OpenApiTags()

> **OpenApiTags**(...`tags`): `ClassDecorator` & `MethodDecorator`

Sets the tags of the operations of a controller or a route, which documentation tools use to group the operations. The tags of a method
are added to the tags of its class. Without tags, an operation gets the name of its controller without the `Controller` suffix.

## Parameters

### tags

...`string`[]

The tags.

## Returns

`ClassDecorator` & `MethodDecorator`

A decorator usable on a class or a method.

# Function: Subscription()

> **Subscription**(`name?`): `MethodDecorator`

A method decorator that resolves a field of the subscription root type. The handler returns an `AsyncIterable`, such as an async generator, with the events of the subscription.

## Parameters

### name?

`string`

The name of the field. Defaults to the method name.

## Returns

`MethodDecorator`

A method decorator.

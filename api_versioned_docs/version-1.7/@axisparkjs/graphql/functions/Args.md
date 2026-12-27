# Function: Args()

> **Args**(`name?`): `ParameterDecorator`

A parameter decorator for injecting the arguments of the field. Without a name, it injects every argument as an object; with a name,
one argument, or `undefined`. Combine it with `@Pipe(ValidateSchema())` to validate an input.

## Parameters

### name?

`string`

The name of the argument.

## Returns

`ParameterDecorator`

A parameter decorator.

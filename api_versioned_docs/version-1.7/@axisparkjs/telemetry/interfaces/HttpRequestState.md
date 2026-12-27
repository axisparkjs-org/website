# Interface: HttpRequestState

What the HTTP instrumentation and the execution instrumentation share about an HTTP request.

## Properties

### span?

> `optional` **span?**: `Span`

The span of the request, created by the execution instrumentation and ended by the HTTP instrumentation.

***

### start

> `readonly` **start**: `number`

When the request started, as a `performance.now()` value, for the duration histogram.

***

### startTime

> `readonly` **startTime**: `Date`

When the request started, for the start time of the span, which is created when the route is known.

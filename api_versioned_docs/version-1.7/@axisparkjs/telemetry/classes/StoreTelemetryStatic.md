# Class: StoreTelemetryStatic

Instruments the stores created by a `StoreProvider`, so the duration of each of their operations is recorded in the
`axispark.store.operation.duration` histogram, with the kind of the store, the operation (the name of the method, such as `get`,
`consume` or `acquire`) and the `error.type` of the operations that fail. The locks returned by the lock stores are instrumented too,
so `release` and `extend` are recorded.

```ts
HttpPluginOptionsFactory.create({ rateLimitStore: StoreTelemetry.instrument(RedisStore('main')) });
```

The operations are recorded only while the `TelemetryPlugin` is registered with metrics: without it, the instrumented stores call the
stores of the provider directly.

## Constructors

### Constructor

> **new StoreTelemetryStatic**(): `StoreTelemetryStatic`

#### Returns

`StoreTelemetryStatic`

## Methods

### instrument()

> **instrument**\<`K`\>(`provider`): [`StoreProvider`](../../store/type-aliases/StoreProvider.md)\<`K`\>

Returns a provider with the same kinds as the given one, whose stores record the duration of each operation.

#### Type Parameters

##### K

`K` *extends* keyof [`StoreTypes`](../../store/interfaces/StoreTypes.md)

#### Parameters

##### provider

[`StoreProvider`](../../store/type-aliases/StoreProvider.md)\<`K`\>

The provider of the stores, such as `MemoryStore()` or `RedisStore('NAME')`.

#### Returns

[`StoreProvider`](../../store/type-aliases/StoreProvider.md)\<`K`\>

The instrumented provider.

***

### register()

> **register**(`meter?`): `void`

Sets the meter that records the operations. The `TelemetryPlugin` calls it when it is registered, and with `undefined` when it stops.

#### Parameters

##### meter?

`Meter`

The meter, or undefined to stop recording.

#### Returns

`void`

# Class: GraphiQLPage

The GraphiQL page served by the GraphQL plugin when `graphiql` is enabled. Its scripts are loaded from a CDN.

## Constructors

### Constructor

> **new GraphiQLPage**(`endpoint`, `subscriptionEndpoint?`): `GraphiQLPage`

#### Parameters

##### endpoint

`string`

The path of the GraphQL endpoint.

##### subscriptionEndpoint?

`string`

The path of the WebSocket endpoint of the subscriptions, if they are served.

#### Returns

`GraphiQLPage`

## Accessors

### html

#### Get Signature

> **get** **html**(): `string`

The HTML of the page.

##### Returns

`string`

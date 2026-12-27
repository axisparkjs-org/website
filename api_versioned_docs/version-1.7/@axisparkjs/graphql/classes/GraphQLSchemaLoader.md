# Class: GraphQLSchemaLoader

Loads the schema of the GraphQL plugin from its SDL or from its files.

## Constructors

### Constructor

> **new GraphQLSchemaLoader**(): `GraphQLSchemaLoader`

#### Returns

`GraphQLSchemaLoader`

## Methods

### load()

> **load**(`schema`, `basePath`): `GraphQLSchema`

Loads the schema.

#### Parameters

##### schema

`string` \| `string`[]

The SDL, or the paths or globs of the files of the schema. A string without whitespace is a path or a glob.

##### basePath

`string`

The base path of the application, which the relative paths are resolved against.

#### Returns

`GraphQLSchema`

The schema, without resolvers.

***

### read()

> **read**(`schema`, `basePath`): `string`

Reads the SDL of the schema. The files of the paths and globs are concatenated in the order of their sorted paths.

#### Parameters

##### schema

`string` \| `string`[]

The SDL, or the paths or globs of the files of the schema.

##### basePath

`string`

The base path of the application.

#### Returns

`string`

The SDL.

#### Throws

Error when a path or a glob matches no file.

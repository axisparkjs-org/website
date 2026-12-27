# Type Alias: GrpcCredentialsOptions

> **GrpcCredentialsOptions** = \{ `type`: `"insecure"`; \} \| \{ `certChain`: `string`; `checkClientCertificate?`: `boolean`; `privateKey`: `string`; `rootCerts?`: `string`; `type`: `"tls"`; \}

The credentials of the gRPC server: `insecure` (plain text), or `tls` with the paths of the certificates, relative to the base path of
the application. The files are read when the plugin is registered.

## Union Members

### Type Literal

\{ `type`: `"insecure"`; \}

***

### Type Literal

\{ `certChain`: `string`; `checkClientCertificate?`: `boolean`; `privateKey`: `string`; `rootCerts?`: `string`; `type`: `"tls"`; \}

#### certChain

> **certChain**: `string`

The path of the certificate chain of the server.

#### checkClientCertificate?

> `optional` **checkClientCertificate?**: `boolean`

Whether the clients must present a certificate signed by the root certificates. Defaults to false.

#### privateKey

> **privateKey**: `string`

The path of the private key of the server.

#### rootCerts?

> `optional` **rootCerts?**: `string`

The path of the root certificates used to verify the client certificates.

#### type

> **type**: `"tls"`

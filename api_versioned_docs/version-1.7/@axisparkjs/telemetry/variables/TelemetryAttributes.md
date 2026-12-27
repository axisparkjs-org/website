# Variable: TelemetryAttributes

> `const` **TelemetryAttributes**: `object`

The names of the attributes of the spans and the metrics recorded by the `TelemetryPlugin`. They follow the OpenTelemetry semantic
conventions where they exist (`http.*`, `rpc.*`, `graphql.*`, `error.type`).

## Type Declaration

### CACHE\_HIT

> `readonly` **CACHE\_HIT**: `"axispark.cache.hit"` = `'axispark.cache.hit'`

### ERROR\_TYPE

> `readonly` **ERROR\_TYPE**: `"error.type"` = `'error.type'`

### GRAPHQL\_FIELD

> `readonly` **GRAPHQL\_FIELD**: `"axispark.graphql.field"` = `'axispark.graphql.field'`

### GRAPHQL\_OPERATION\_NAME

> `readonly` **GRAPHQL\_OPERATION\_NAME**: `"graphql.operation.name"` = `'graphql.operation.name'`

### GRAPHQL\_OPERATION\_TYPE

> `readonly` **GRAPHQL\_OPERATION\_TYPE**: `"graphql.operation.type"` = `'graphql.operation.type'`

### HANDLER

> `readonly` **HANDLER**: `"axispark.handler"` = `'axispark.handler'`

### HEALTH\_CHECK

> `readonly` **HEALTH\_CHECK**: `"axispark.health.check"` = `'axispark.health.check'`

### HTTP\_REQUEST\_METHOD

> `readonly` **HTTP\_REQUEST\_METHOD**: `"http.request.method"` = `'http.request.method'`

### HTTP\_RESPONSE\_STATUS\_CODE

> `readonly` **HTTP\_RESPONSE\_STATUS\_CODE**: `"http.response.status_code"` = `'http.response.status_code'`

### HTTP\_ROUTE

> `readonly` **HTTP\_ROUTE**: `"http.route"` = `'http.route'`

### JOB\_EXCLUSIVE\_MODE

> `readonly` **JOB\_EXCLUSIVE\_MODE**: `"axispark.job.exclusive_mode"` = `'axispark.job.exclusive_mode'`

### JOB\_NAME

> `readonly` **JOB\_NAME**: `"axispark.job.name"` = `'axispark.job.name'`

### JOB\_SKIP\_REASON

> `readonly` **JOB\_SKIP\_REASON**: `"axispark.job.skip_reason"` = `'axispark.job.skip_reason'`

### JOB\_TYPE

> `readonly` **JOB\_TYPE**: `"axispark.job.type"` = `'axispark.job.type'`

### MCP\_CAPABILITY

> `readonly` **MCP\_CAPABILITY**: `"axispark.mcp.capability"` = `'axispark.mcp.capability'`

### MCP\_NAME

> `readonly` **MCP\_NAME**: `"axispark.mcp.name"` = `'axispark.mcp.name'`

### OUTCOME

> `readonly` **OUTCOME**: `"outcome"` = `'outcome'`

### RPC\_GRPC\_STATUS\_CODE

> `readonly` **RPC\_GRPC\_STATUS\_CODE**: `"rpc.grpc.status_code"` = `'rpc.grpc.status_code'`

### RPC\_METHOD

> `readonly` **RPC\_METHOD**: `"rpc.method"` = `'rpc.method'`

### RPC\_SERVICE

> `readonly` **RPC\_SERVICE**: `"rpc.service"` = `'rpc.service'`

### RPC\_SYSTEM

> `readonly` **RPC\_SYSTEM**: `"rpc.system"` = `'rpc.system'`

### STORE\_KIND

> `readonly` **STORE\_KIND**: `"axispark.store.kind"` = `'axispark.store.kind'`

### STORE\_OPERATION

> `readonly` **STORE\_OPERATION**: `"axispark.store.operation"` = `'axispark.store.operation'`

### TRANSPORT

> `readonly` **TRANSPORT**: `"axispark.transport"` = `'axispark.transport'`

### WEBSOCKET\_EVENT

> `readonly` **WEBSOCKET\_EVENT**: `"axispark.websocket.event"` = `'axispark.websocket.event'`

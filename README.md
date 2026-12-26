# where-server-app-rqlite
rqlite app module for where-server. Uses [rqlite-js](https://github.com/rqlite/rqlite-js) to access rqlite over its HTTP API.

## Installation
```sh
npm i @where-org/where-server-app-rqlite
```

## Configuration

Add the following to `config/server-app.yaml`.

- `[...]` - placeholder, replace with your value
- `${VAR:-default}` - environment variable with default value

```yaml
[APP_NAME]:

  app:
    module: '@where-org/where-server-app-rqlite'
    credential:
      hosts   : ${RQLITE_HOSTS:-http://localhost:4001}
      username: ${RQLITE_USERNAME}
      password: ${RQLITE_PASSWORD}
```

| Field      | Description                                                                          |
| ---------- | ------------------------------------------------------------------------------------ |
| `hosts`    | URL of an rqlite node, or an array of URLs of the cluster nodes.                     |
| `username` | Username for rqlite HTTP basic authentication. Omit it when authentication is off.   |
| `password` | Password for rqlite HTTP basic authentication.                                       |

Each scope is a table name. Create the tables in rqlite beforehand.

## Responses

- `get` returns the rows as objects.
- `post`, `put` and `delete` return `[{ changes, lastInsertRowid }]`.
- `put` and `delete` that change no rows return 404.
- SQL errors return 404. Connection errors to rqlite return 500.

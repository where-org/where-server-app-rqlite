<p align="right">
  EN | <a href="https://github.com/where-org/where-server-app-rqlite/blob/main/README.ja.md">JA</a>
</p>

<h1 align="center">where-server-app-rqlite</h1>

<p align="center">
  <i>where-server-app-module. Provides access to rqlite</i>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@where-org/where-server-app-rqlite"><img src="https://img.shields.io/npm/v/@where-org/where-server-app-rqlite?labelColor=222&color=fff" alt="npm"></a>
  <a href="https://www.npmjs.com/package/@where-org/where-server-app-rqlite"><img src="https://img.shields.io/node/v/@where-org/where-server-app-rqlite?labelColor=222&color=fff" alt="Node.js"></a>
  <a href="https://github.com/where-org/where-server-app-rqlite/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@where-org/where-server-app-rqlite?labelColor=222&color=fff" alt="License"></a>
</p>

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

## Conditions

- `*` and `!*` ignore the case of ASCII letters.
- `=` and `!` are case-sensitive.
- Rows with null come first in ascending order and last in descending order.

## Responses

- `get` returns the rows as objects.
- `post`, `put` and `delete` return `[{ changes, lastInsertRowid }]`. `lastInsertRowid` is the rowid of the last inserted row.
- `put` and `delete` that change no rows return 404.
- SQL errors return 404. Connection errors to rqlite return 500.

## Values

| Column          | Returned as          |
| --------------- | -------------------- |
| INTEGER, BIGINT | number               |
| REAL, DECIMAL   | number               |
| BOOLEAN         | `true` or `false`    |
| DATE, TIMESTAMP | stored time with `Z` |

Integers outside the safe integer range are rounded. Store them in a TEXT column.

Date values are written in the local time of the Node.js process, without a time zone.

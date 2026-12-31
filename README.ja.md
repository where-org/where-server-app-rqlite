<p align="right">
  <a href="https://github.com/where-org/where-server-app-rqlite/blob/main/README.md">EN</a> | JA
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

## インストール
```sh
npm i @where-org/where-server-app-rqlite
```

## 設定

`config/server-app.yaml` に次を書きます。

- `[...]` - プレースホルダー。値に置き換えます
- `${VAR:-default}` - 環境変数。無いときは既定値になります

```yaml
[APP_NAME]:

  app:
    module: '@where-org/where-server-app-rqlite'
    credential:
      hosts   : ${RQLITE_HOSTS:-http://localhost:4001}
      username: ${RQLITE_USERNAME}
      password: ${RQLITE_PASSWORD}
```

| キー | 説明 |
|---|---|
| `hosts` | rqlite のノードの URL。クラスターのときは、ノードの URL の配列 |
| `username` | rqlite の Basic 認証のユーザー名。認証が無いときは書かない |
| `password` | rqlite の Basic 認証のパスワード |

scope はテーブル名です。テーブルは先に rqlite に作っておきます。

## 条件

- `*` と `!*` は、英字の大文字と小文字を区別しません。
- `=` と `!` は、大文字と小文字を区別します。
- null の行は、昇順で先頭、降順で末尾になります。

## 応答

- `get` は、行をオブジェクトで返します。
- `post`、`put`、`delete` は `[{ changes, lastInsertRowid }]` を返します。`lastInsertRowid` は、最後に追加した行の rowid です。
- `put` と `delete` は、変わる行が無いと 404 を返します。
- SQL のエラーは 404、rqlite への接続エラーは 500 を返します。

## 返る値

| 列 | 返る値 |
|---|---|
| INTEGER、BIGINT | 数値 |
| REAL、DECIMAL | 数値 |
| BOOLEAN | `true` か `false` |
| DATE、TIMESTAMP | 保存されている時刻に `Z` を付けた文字列 |

安全な範囲を超える整数は丸められます。TEXT の列に入れてください。

日時は、Node.js のプロセスのローカル時刻で、タイムゾーンを付けずに書き込みます。
